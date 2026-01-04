import {createSlice, createAsyncThunk, PayloadAction} from '@reduxjs/toolkit';
import {apiService} from '../../services/api';
import {SearchState} from '../../types';

const initialState: SearchState = {
  query: '',
  results: [],
  status: 'idle',
  error: null,
  currentPage: 0,
  totalPages: 0,
  hasMore: true,
};

// Async thunk for searching characters
export const searchCharacters = createAsyncThunk(
  'search/searchCharacters',
  async ({query, page}: {query: string; page: number}, {rejectWithValue}) => {
    try {
      const response = await apiService.searchCharacters(query, page);
      return {
        characters: response.results,
        page,
        totalPages: response.info.pages,
        hasMore: response.info.next !== null,
        isNewSearch: page === 1,
      };
    } catch (error) {
      return rejectWithValue(
        error instanceof Error ? error.message : 'Search failed',
      );
    }
  },
);

const searchSlice = createSlice({
  name: 'search',
  initialState,
  reducers: {
    // Set search query
    setSearchQuery: (state, action: PayloadAction<string>) => {
      state.query = action.payload;
    },
    // Clear search
    clearSearch: state => {
      state.query = '';
      state.results = [];
      state.status = 'idle';
      state.error = null;
      state.currentPage = 0;
      state.totalPages = 0;
      state.hasMore = true;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(searchCharacters.pending, (state, action) => {
        // Only show loading for new search, not pagination
        if (action.meta.arg.page === 1) {
          state.status = 'loading';
        }
        state.error = null;
      })
      .addCase(searchCharacters.fulfilled, (state, action) => {
        state.status = 'succeeded';
        if (action.payload.isNewSearch) {
          state.results = action.payload.characters;
        } else {
          // Append results, avoiding duplicates
          const newCharacters = action.payload.characters.filter(
            newChar => !state.results.some(existing => existing.id === newChar.id),
          );
          state.results = [...state.results, ...newCharacters];
        }
        state.currentPage = action.payload.page;
        state.totalPages = action.payload.totalPages;
        state.hasMore = action.payload.hasMore;
      })
      .addCase(searchCharacters.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload as string;
      });
  },
});

export const {setSearchQuery, clearSearch} = searchSlice.actions;
export default searchSlice.reducer;

