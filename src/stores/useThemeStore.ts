import { create } from 'zustand';
import { ipcService } from '../services/ipcService';
import type { ThemeId } from '../types';

interface ThemeState {
  currentTheme: ThemeId;
  setTheme: (themeId: ThemeId) => void;
  initTheme: () => Promise<void>;
}

export const useThemeStore = create<ThemeState>((set) => ({
  currentTheme: 'zero-one',

  setTheme: (themeId: ThemeId) => {
    document.documentElement.setAttribute('data-theme', themeId);
    ipcService.setSetting('theme', themeId);
    set({ currentTheme: themeId });
  },

  initTheme: async () => {
    try {
      const saved = await ipcService.getSetting('theme');
      if (saved) {
        document.documentElement.setAttribute('data-theme', saved);
        set({ currentTheme: saved as ThemeId });
      } else {
        document.documentElement.setAttribute('data-theme', 'zero-one');
      }
    } catch {
      document.documentElement.setAttribute('data-theme', 'zero-one');
    }
  },
}));
