// API Configuration
export const API_BASE_URL = 'https://rickandmortyapi.com/api';
export const CHARACTERS_ENDPOINT = '/character';

// Pagination
export const PAGE_SIZE = 20;

// Storage Keys
export const STORAGE_KEYS = {
  FAVORITES: '@eduCase_favorites',
  LAST_VIEWED: '@eduCase_lastViewed',
  CACHED_CHARACTERS: '@eduCase_cachedCharacters',
  THEME_MODE: '@eduCase_themeMode',
} as const;

// Dark Theme Colors
export const DARK_COLORS = {
  primary: '#1a1a2e',
  secondary: '#16213e',
  accent: '#0f3460',
  highlight: '#e94560',
  text: '#eaeaea',
  textSecondary: '#a0a0a0',
  success: '#4ade80',
  warning: '#fbbf24',
  error: '#ef4444',
  background: '#0f0f1a',
  card: '#1e1e2e',
  border: '#2a2a3e',
  statusBarStyle: 'light-content' as const,
} as const;

// Light Theme Colors
export const LIGHT_COLORS = {
  primary: '#6366f1',
  secondary: '#e0e7ff',
  accent: '#4f46e5',
  highlight: '#ec4899',
  text: '#1e1b4b',
  textSecondary: '#64748b',
  success: '#22c55e',
  warning: '#f59e0b',
  error: '#ef4444',
  background: '#f8fafc',
  card: '#ffffff',
  border: '#e2e8f0',
  statusBarStyle: 'dark-content' as const,
} as const;

// Default COLORS export for backward compatibility
export const COLORS = DARK_COLORS;

// Theme type
export type ThemeColors = typeof DARK_COLORS;

// Status Colors (same for both themes)
export const STATUS_COLORS = {
  Alive: '#22c55e',
  Dead: '#ef4444',
  unknown: '#94a3b8',
} as const;
