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
} as const;

// Colors
export const COLORS = {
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
} as const;

// Status Colors
export const STATUS_COLORS = {
  Alive: '#4ade80',
  Dead: '#ef4444',
  unknown: '#a0a0a0',
} as const;

