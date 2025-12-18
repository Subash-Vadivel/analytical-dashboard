import { useAppDispatch, useAppSelector } from '../../app/hooks';
import { setTheme, toggleSidebar, setSidebarCollapsed } from './settingsSlice';
import type { ThemeMode } from './settingsSlice';

export const useSettings = () => {
  const dispatch = useAppDispatch();
  const settings = useAppSelector((state) => state.settings);

  return {
    ...settings,
    setTheme: (theme: ThemeMode) => dispatch(setTheme(theme)),
    toggleSidebar: () => dispatch(toggleSidebar()),
    setSidebarCollapsed: (collapsed: boolean) => dispatch(setSidebarCollapsed(collapsed)),
  };
};

