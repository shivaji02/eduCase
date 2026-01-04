// Character type from Rick and Morty API
export interface Character {
  id: number;
  name: string;
  status: 'Alive' | 'Dead' | 'unknown';
  species: string;
  type: string;
  gender: 'Female' | 'Male' | 'Genderless' | 'unknown';
  origin: {
    name: string;
    url: string;
  };
  location: {
    name: string;
    url: string;
  };
  image: string;
  episode: string[];
  url: string;
  created: string;
}

// API Response type
export interface ApiResponse {
  info: {
    count: number;
    pages: number;
    next: string | null;
    prev: string | null;
  };
  results: Character[];
}

// Loading states
export type LoadingState = 'idle' | 'loading' | 'succeeded' | 'failed';

// Characters state
export interface CharactersState {
  items: Character[];
  status: LoadingState;
  error: string | null;
  currentPage: number;
  totalPages: number;
  hasMore: boolean;
}

// Search state
export interface SearchState {
  query: string;
  results: Character[];
  status: LoadingState;
  error: string | null;
  currentPage: number;
  totalPages: number;
  hasMore: boolean;
}

// Favorites state
export interface FavoritesState {
  items: Character[];
}

// Root state type
export interface RootState {
  characters: CharactersState;
  search: SearchState;
  favorites: FavoritesState;
}

// Navigation param list
export type RootStackParamList = {
  Home: undefined;
  Detail: {character: Character};
  Favorites: undefined;
};

