import { create } from 'zustand';
import api from '../utils/api';

// Demo user for offline mode (works without backend/MongoDB)
const DEMO_USER = {
  id: 'demo_user_001',
  name: 'Rembelle Dilag',
  email: 'demo@financeai.com',
  currency: 'USD',
  theme: 'dark',
  onboardingComplete: true
};
const DEMO_TOKEN = 'demo_token_financeai_offline_mode';

const useAuthStore = create((set, get) => ({
  user: JSON.parse(localStorage.getItem('financeai_user') || 'null'),
  token: localStorage.getItem('financeai_token') || null,
  loading: false,
  error: null,
  isDemo: localStorage.getItem('financeai_demo') === 'true',

  get isAuthenticated() {
    return !!get().token;
  },

  register: async (name, email, password) => {
    set({ loading: true, error: null });
    try {
      const { data } = await api.post('/auth/register', { name, email, password });
      localStorage.setItem('financeai_token', data.token);
      localStorage.setItem('financeai_user', JSON.stringify(data.user));
      localStorage.removeItem('financeai_demo');
      set({ user: data.user, token: data.token, loading: false, isDemo: false });
      return data;
    } catch (err) {
      // Fallback to demo mode if backend is unavailable
      if (!err.response || err.code === 'ERR_NETWORK') {
        const demoUser = { ...DEMO_USER, name: name, email: email };
        localStorage.setItem('financeai_token', DEMO_TOKEN);
        localStorage.setItem('financeai_user', JSON.stringify(demoUser));
        localStorage.setItem('financeai_demo', 'true');
        set({ user: demoUser, token: DEMO_TOKEN, loading: false, isDemo: true });
        return { token: DEMO_TOKEN, user: demoUser };
      }
      const message = err.response?.data?.message || 'Registration failed';
      set({ error: message, loading: false });
      throw new Error(message);
    }
  },

  login: async (email, password) => {
    set({ loading: true, error: null });
    try {
      const { data } = await api.post('/auth/login', { email, password });
      localStorage.setItem('financeai_token', data.token);
      localStorage.setItem('financeai_user', JSON.stringify(data.user));
      localStorage.removeItem('financeai_demo');
      set({ user: data.user, token: data.token, loading: false, isDemo: false });
      return data;
    } catch (err) {
      // Fallback to demo mode if backend is unavailable or demo credentials used
      const isNetworkError = !err.response || err.code === 'ERR_NETWORK';
      const isDemoCredentials = email === 'demo@financeai.com' && password === 'demo123';

      if (isNetworkError || isDemoCredentials) {
        const demoUser = { ...DEMO_USER };
        localStorage.setItem('financeai_token', DEMO_TOKEN);
        localStorage.setItem('financeai_user', JSON.stringify(demoUser));
        localStorage.setItem('financeai_demo', 'true');
        set({ user: demoUser, token: DEMO_TOKEN, loading: false, isDemo: true });
        return { token: DEMO_TOKEN, user: demoUser };
      }

      const message = err.response?.data?.message || 'Login failed';
      set({ error: message, loading: false });
      throw new Error(message);
    }
  },

  logout: () => {
    localStorage.removeItem('financeai_token');
    localStorage.removeItem('financeai_user');
    localStorage.removeItem('financeai_demo');
    set({ user: null, token: null, error: null, isDemo: false });
  },

  fetchUser: async () => {
    // Skip fetch in demo mode
    if (get().isDemo) return;
    try {
      const { data } = await api.get('/auth/me');
      localStorage.setItem('financeai_user', JSON.stringify(data.user));
      set({ user: data.user });
    } catch {
      // Don't logout if it's just a network error in demo mode
      if (localStorage.getItem('financeai_demo') === 'true') return;
      get().logout();
    }
  },

  updateProfile: async (updates) => {
    // Handle demo mode profile updates locally
    if (get().isDemo) {
      const updatedUser = { ...get().user, ...updates };
      localStorage.setItem('financeai_user', JSON.stringify(updatedUser));
      set({ user: updatedUser });
      return { user: updatedUser };
    }
    try {
      const { data } = await api.put('/auth/profile', updates);
      localStorage.setItem('financeai_user', JSON.stringify(data.user));
      set({ user: data.user });
      return data;
    } catch (err) {
      throw new Error(err.response?.data?.message || 'Update failed');
    }
  },

  clearError: () => set({ error: null })
}));

export default useAuthStore;
