import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';

export type ThemeMode = 'light' | 'dark' | 'system';

export interface SettingsState {
  theme: ThemeMode;
  sidebarCollapsed: boolean;
}

const getInitialTheme = (): ThemeMode => {
  const stored = localStorage.getItem('theme');
  if (stored && ['light', 'dark', 'system'].includes(stored)) {
    return stored as ThemeMode;
  }
  return 'system';
};

const initialState: SettingsState = {
  theme: getInitialTheme(),
  sidebarCollapsed: false,
};

const settingsSlice = createSlice({
  name: 'settings',
  initialState,
  reducers: {
    setTheme: (state, action: PayloadAction<ThemeMode>) => {
      state.theme = action.payload;
      localStorage.setItem('theme', action.payload);
    },
    toggleSidebar: (state) => {
      state.sidebarCollapsed = !state.sidebarCollapsed;
    },
    setSidebarCollapsed: (state, action: PayloadAction<boolean>) => {
      state.sidebarCollapsed = action.payload;
    },
  },
});

export const { setTheme, toggleSidebar, setSidebarCollapsed } = settingsSlice.actions;
export default settingsSlice.reducer;

