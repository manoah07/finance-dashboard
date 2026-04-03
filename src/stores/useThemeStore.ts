import { create } from 'zustand';

interface ThemeStore {
  isDark: boolean;
  toggleTheme: () => void;
}

export const useThemeStore = create<ThemeStore>((set) => ({
  isDark: false,
  toggleTheme: () =>
    set((state) => {
      const newDark = !state.isDark;
      document.documentElement.classList.toggle('dark', newDark);
      localStorage.setItem('finance-theme', newDark ? 'dark' : 'light');
      return { isDark: newDark };
    }),
}));