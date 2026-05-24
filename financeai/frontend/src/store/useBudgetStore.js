import { create } from 'zustand';
import api from '../utils/api';

const useBudgetStore = create((set, get) => ({
  budgets: [],
  loading: false,
  error: null,

  fetchBudgets: async () => {
    set({ loading: true, error: null });
    try {
      const { data } = await api.get('/budgets');
      set({ budgets: data.data, loading: false });
    } catch (err) {
      set({ error: err.response?.data?.message || 'Failed to load budgets', loading: false });
    }
  },

  createBudget: async (budget) => {
    try {
      const { data } = await api.post('/budgets', budget);
      set({ budgets: [...get().budgets, data.data] });
      return data.data;
    } catch (err) {
      throw new Error(err.response?.data?.message || 'Failed to create budget');
    }
  },

  updateBudget: async (id, updates) => {
    try {
      const { data } = await api.put(`/budgets/${id}`, updates);
      set({ budgets: get().budgets.map(b => b._id === id ? data.data : b) });
      return data.data;
    } catch (err) {
      throw new Error(err.response?.data?.message || 'Failed to update budget');
    }
  },

  deleteBudget: async (id) => {
    try {
      await api.delete(`/budgets/${id}`);
      set({ budgets: get().budgets.filter(b => b._id !== id) });
    } catch (err) {
      throw new Error(err.response?.data?.message || 'Failed to delete budget');
    }
  }
}));

export default useBudgetStore;
