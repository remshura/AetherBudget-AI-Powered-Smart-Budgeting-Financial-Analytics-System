import { create } from 'zustand';

const useThemeStore = create((set, get) => ({
  theme: localStorage.getItem('financeai_theme') || 'dark',

  toggleTheme: () => {
    const next = get().theme === 'dark' ? 'light' : 'dark';
    localStorage.setItem('financeai_theme', next);
    document.documentElement.classList.toggle('dark', next === 'dark');
    set({ theme: next });
  },

  initTheme: () => {
    const saved = localStorage.getItem('financeai_theme') || 'dark';
    document.documentElement.classList.toggle('dark', saved === 'dark');
    set({ theme: saved });
  }
}));

export default useThemeStore;
