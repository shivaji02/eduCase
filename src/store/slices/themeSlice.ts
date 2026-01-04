import {createSlice, PayloadAction} from '@reduxjs/toolkit';

export type ThemeMode = 'light' | 'dark' | 'system';

interface ThemeState {
  mode: ThemeMode;
  isDark: boolean;
}

const initialState: ThemeState = {
  mode: 'dark', // Default to dark mode
  isDark: true,
};

const themeSlice = createSlice({
  name: 'theme',
  initialState,
  reducers: {
    setThemeMode: (state, action: PayloadAction<ThemeMode>) => {
      state.mode = action.payload;
      // For 'system', we'll handle it in the hook based on device preference
      if (action.payload === 'light') {
        state.isDark = false;
      } else if (action.payload === 'dark') {
        state.isDark = true;
      }
    },
    setIsDark: (state, action: PayloadAction<boolean>) => {
      state.isDark = action.payload;
    },
    toggleTheme: state => {
      if (state.mode === 'dark') {
        state.mode = 'light';
        state.isDark = false;
      } else {
        state.mode = 'dark';
        state.isDark = true;
      }
    },
  },
});

export const {setThemeMode, setIsDark, toggleTheme} = themeSlice.actions;
export default themeSlice.reducer;

