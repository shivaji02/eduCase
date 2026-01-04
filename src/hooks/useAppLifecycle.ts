import {useEffect, useRef} from 'react';
import {AppState, AppStateStatus} from 'react-native';
import {useAppDispatch, useAppSelector} from '../store';
import {refreshCharacters} from '../store/slices/charactersSlice';
import {storageService} from '../services/storage';

/**
 * Hook to handle app lifecycle events
 * - Tracks app state changes (active, background, inactive)
 * - Refreshes data when app comes to foreground
 * - Saves state when app goes to background
 */
export const useAppLifecycle = () => {
  const dispatch = useAppDispatch();
  const favorites = useAppSelector(state => state.favorites.items);
  const appState = useRef<AppStateStatus>(AppState.currentState);
  const lastBackgroundTime = useRef<number | null>(null);

  useEffect(() => {
    const handleAppStateChange = async (nextAppState: AppStateStatus) => {
      // App coming to foreground
      if (
        appState.current.match(/inactive|background/) &&
        nextAppState === 'active'
      ) {
        console.log('App came to foreground');

        // Refresh data if app was in background for more than 5 minutes
        if (lastBackgroundTime.current) {
          const timeInBackground = Date.now() - lastBackgroundTime.current;
          const fiveMinutes = 5 * 60 * 1000;

          if (timeInBackground > fiveMinutes) {
            console.log('Refreshing data after long background period');
            dispatch(refreshCharacters());
          }
        }

        lastBackgroundTime.current = null;
      }

      // App going to background
      if (
        appState.current === 'active' &&
        nextAppState.match(/inactive|background/)
      ) {
        console.log('App going to background');
        lastBackgroundTime.current = Date.now();

        // Save current state before going to background
        try {
          await storageService.saveFavorites(favorites);
        } catch (error) {
          console.error('Error saving state on background:', error);
        }
      }

      appState.current = nextAppState;
    };

    const subscription = AppState.addEventListener('change', handleAppStateChange);

    return () => {
      subscription.remove();
    };
  }, [dispatch, favorites]);
};

