import {useMemo, useCallback} from 'react';
import {useColorScheme} from 'react-native';
import {useAppDispatch, useAppSelector} from '../store';
import {toggleTheme, setThemeMode, ThemeMode} from '../store/slices/themeSlice';
import {DARK_COLORS, LIGHT_COLORS, ThemeColors} from '../constants';

/**
 * Hook to access and control the app theme
 * Returns current colors based on theme mode and toggle function
 */
export const useTheme = () => {
  const dispatch = useAppDispatch();
  const {mode, isDark} = useAppSelector(state => state.theme);
  const systemColorScheme = useColorScheme();

  // Determine if we should use dark mode
  const shouldUseDark = useMemo(() => {
    if (mode === 'system') {
      return systemColorScheme === 'dark';
    }
    return isDark;
  }, [mode, isDark, systemColorScheme]);

  // Get current theme colors
  const colors: ThemeColors = useMemo(() => {
    return shouldUseDark ? DARK_COLORS : LIGHT_COLORS;
  }, [shouldUseDark]);

  // Toggle between light and dark
  const toggle = useCallback(() => {
    dispatch(toggleTheme());
  }, [dispatch]);

  // Set specific theme mode
  const setMode = useCallback(
    (newMode: ThemeMode) => {
      dispatch(setThemeMode(newMode));
    },
    [dispatch],
  );

  return {
    colors,
    isDark: shouldUseDark,
    mode,
    toggle,
    setMode,
  };
};

