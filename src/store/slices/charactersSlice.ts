import {createSlice, createAsyncThunk, PayloadAction} from '@reduxjs/toolkit';
import {apiService} from '../../services/api';
import {Character, CharactersState} from '../../types';

const initialState: CharactersState = {
  items: [],
  status: 'idle',
  error: null,
  currentPage: 0,
  totalPages: 0,
  hasMore: true,
};

// Async thunk for fetching characters with pagination
export const fetchCharacters = createAsyncThunk(
  'characters/fetchCharacters',
  async (page: number, {rejectWithValue}) => {
    try {
      const response = await apiService.getCharacters(page);
      return {
        characters: response.results,
        page,
        totalPages: response.info.pages,
        hasMore: response.info.next !== null,
      };
    } catch (error) {
      return rejectWithValue(
        error instanceof Error ? error.message : 'Failed to fetch characters',
      );
    }
  },
);

// Async thunk for refreshing (pull-to-refresh)
export const refreshCharacters = createAsyncThunk(
  'characters/refreshCharacters',
  async (_, {rejectWithValue}) => {
    try {
      const response = await apiService.getCharacters(1);
      return {
        characters: response.results,
        totalPages: response.info.pages,
        hasMore: response.info.next !== null,
      };
    } catch (error) {
      return rejectWithValue(
        error instanceof Error ? error.message : 'Failed to refresh characters',
      );
    }
  },
);

const charactersSlice = createSlice({
  name: 'characters',
  initialState,
  reducers: {
    // Reset state
    resetCharacters: state => {
      state.items = [];
      state.status = 'idle';
      state.error = null;
      state.currentPage = 0;
      state.totalPages = 0;
      state.hasMore = true;
    },
    // Set cached characters (for persistence)
    setCachedCharacters: (state, action: PayloadAction<Character[]>) => {
      if (state.items.length === 0 && action.payload.length > 0) {
        state.items = action.payload;
        state.status = 'succeeded';
      }
    },
  },
  extraReducers: builder => {
    builder
      // Fetch characters
      .addCase(fetchCharacters.pending, state => {
        state.status = state.items.length === 0 ? 'loading' : 'succeeded';
        state.error = null;
      })
      .addCase(fetchCharacters.fulfilled, (state, action) => {
        state.status = 'succeeded';
        // Append new characters, avoiding duplicates
        const newCharacters = action.payload.characters.filter(
          newChar => !state.items.some(existing => existing.id === newChar.id),
        );
        state.items = [...state.items, ...newCharacters];
        state.currentPage = action.payload.page;
        state.totalPages = action.payload.totalPages;
        state.hasMore = action.payload.hasMore;
      })
      .addCase(fetchCharacters.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload as string;
      })
      // Refresh characters
      .addCase(refreshCharacters.pending, state => {
        state.error = null;
      })
      .addCase(refreshCharacters.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload.characters;
        state.currentPage = 1;
        state.totalPages = action.payload.totalPages;
        state.hasMore = action.payload.hasMore;
      })
      .addCase(refreshCharacters.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload as string;
      });
  },
});

export const {resetCharacters, setCachedCharacters} = charactersSlice.actions;
export default charactersSlice.reducer;

