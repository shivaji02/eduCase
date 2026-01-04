import {createSlice, PayloadAction} from '@reduxjs/toolkit';
import {Character, FavoritesState} from '../../types';

const initialState: FavoritesState = {
  items: [],
};

const favoritesSlice = createSlice({
  name: 'favorites',
  initialState,
  reducers: {
    // Add a character to favorites
    addFavorite: (state, action: PayloadAction<Character>) => {
      const exists = state.items.some(item => item.id === action.payload.id);
      if (!exists) {
        state.items.push(action.payload);
      }
    },
    // Remove a character from favorites
    removeFavorite: (state, action: PayloadAction<number>) => {
      state.items = state.items.filter(item => item.id !== action.payload);
    },
    // Toggle favorite status
    toggleFavorite: (state, action: PayloadAction<Character>) => {
      const index = state.items.findIndex(item => item.id === action.payload.id);
      if (index >= 0) {
        state.items.splice(index, 1);
      } else {
        state.items.push(action.payload);
      }
    },
    // Set favorites (for persistence/rehydration)
    setFavorites: (state, action: PayloadAction<Character[]>) => {
      state.items = action.payload;
    },
    // Clear all favorites
    clearFavorites: state => {
      state.items = [];
    },
  },
});

export const {
  addFavorite,
  removeFavorite,
  toggleFavorite,
  setFavorites,
  clearFavorites,
} = favoritesSlice.actions;

export default favoritesSlice.reducer;

