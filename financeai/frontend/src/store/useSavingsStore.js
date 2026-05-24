import { create } from 'zustand';
import api from '../utils/api';

const useSavingsStore = create((set, get) => ({
  goals: [],
  loading: false,
  error: null,

  fetchGoals: async () => {
    set({ loading: true, error: null });
    try {
      const { data } = await api.get('/savings-goals');
      set({ goals: data.data, loading: false });
    } catch (err) {
      set({ error: err.response?.data?.message || 'Failed to load goals', loading: false });
    }
  },

  createGoal: async (goal) => {
    try {
      const { data } = await api.post('/savings-goals', goal);
      set({ goals: [data.data, ...get().goals] });
      return data.data;
    } catch (err) {
      throw new Error(err.response?.data?.message || 'Failed to create goal');
    }
  },

  updateGoal: async (id, updates) => {
    try {
      const { data } = await api.put(`/savings-goals/${id}`, updates);
      set({ goals: get().goals.map(g => g._id === id ? data.data : g) });
      return data.data;
    } catch (err) {
      throw new Error(err.response?.data?.message || 'Failed to update goal');
    }
  },

  addFunds: async (id, amount) => {
    try {
      const { data } = await api.post(`/savings-goals/${id}/fund`, { amount });
      set({ goals: get().goals.map(g => g._id === id ? data.data : g) });
      return data;
    } catch (err) {
      throw new Error(err.response?.data?.message || 'Failed to add funds');
    }
  },

  deleteGoal: async (id) => {
    try {
      await api.delete(`/savings-goals/${id}`);
      set({ goals: get().goals.filter(g => g._id !== id) });
    } catch (err) {
      throw new Error(err.response?.data?.message || 'Failed to delete goal');
    }
  }
}));

export default useSavingsStore;
