import {useEffect, useState, useRef} from 'react';
import {useAppDispatch, useAppSelector} from '../store';
import {setFavorites} from '../store/slices/favoritesSlice';
import {setCachedCharacters} from '../store/slices/charactersSlice';
import {setThemeMode, ThemeMode} from '../store/slices/themeSlice';
import {storageService} from '../services/storage';

/**
 * Hook to handle data persistence
 * - Loads saved data on app start
 * - Saves data when it changes
 */
export const usePersistence = () => {
  const dispatch = useAppDispatch();
  const favorites = useAppSelector(state => state.favorites.items);
  const characters = useAppSelector(state => state.characters.items);
  const themeMode = useAppSelector(state => state.theme.mode);
  const [isRehydrated, setIsRehydrated] = useState(false);
  const isInitialMount = useRef(true);

  // Load saved data on mount
  useEffect(() => {
    const loadPersistedData = async () => {
      try {
        // Load theme preference
        const savedTheme = await storageService.loadTheme();
        if (savedTheme) {
          dispatch(setThemeMode(savedTheme as ThemeMode));
        }

        // Load favorites
        const savedFavorites = await storageService.loadFavorites();
        if (savedFavorites.length > 0) {
          dispatch(setFavorites(savedFavorites));
        }

        // Load cached characters for offline support
        const cachedCharacters = await storageService.loadCachedCharacters();
        if (cachedCharacters.length > 0) {
          dispatch(setCachedCharacters(cachedCharacters));
        }
      } catch (error) {
        console.error('Error loading persisted data:', error);
      } finally {
        setIsRehydrated(true);
      }
    };

    loadPersistedData();
  }, [dispatch]);

  // Save favorites when they change
  useEffect(() => {
    if (isInitialMount.current) {
      return;
    }

    const saveFavorites = async () => {
      try {
        await storageService.saveFavorites(favorites);
      } catch (error) {
        console.error('Error saving favorites:', error);
      }
    };

    saveFavorites();
  }, [favorites]);

  // Save theme when it changes
  useEffect(() => {
    if (isInitialMount.current) {
      return;
    }

    const saveTheme = async () => {
      try {
        await storageService.saveTheme(themeMode);
      } catch (error) {
        console.error('Error saving theme:', error);
      }
    };

    saveTheme();
  }, [themeMode]);

  // Cache characters for offline access
  useEffect(() => {
    if (isInitialMount.current) {
      isInitialMount.current = false;
      return;
    }

    const cacheCharacters = async () => {
      if (characters.length > 0) {
        try {
          // Only cache first 40 characters to save storage
          const toCache = characters.slice(0, 40);
          await storageService.cacheCharacters(toCache);
        } catch (error) {
          console.error('Error caching characters:', error);
        }
      }
    };

    cacheCharacters();
  }, [characters]);

  return {isRehydrated};
};
