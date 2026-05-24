import { create } from 'zustand';
import api from '../utils/api';

const useTransactionStore = create((set, get) => ({
  transactions: [],
  pagination: { page: 1, limit: 20, total: 0, pages: 0 },
  categories: [],
  loading: false,
  error: null,
  filters: { type: '', category: '', search: '', startDate: '', endDate: '', paymentMethod: '' },

  fetchTransactions: async (params = {}) => {
    set({ loading: true, error: null });
    try {
      const { filters } = get();
      const query = { ...filters, ...params };
      Object.keys(query).forEach(k => { if (!query[k]) delete query[k]; });

      const { data } = await api.get('/transactions', { params: query });
      set({ transactions: data.data, pagination: data.pagination, loading: false });
    } catch (err) {
      set({ error: err.response?.data?.message || 'Failed to load transactions', loading: false });
    }
  },

  createTransaction: async (transaction) => {
    try {
      const { data } = await api.post('/transactions', transaction);
      const current = get().transactions;
      set({ transactions: [data.data, ...current] });
      return data.data;
    } catch (err) {
      throw new Error(err.response?.data?.message || 'Failed to create transaction');
    }
  },

  updateTransaction: async (id, updates) => {
    try {
      const { data } = await api.put(`/transactions/${id}`, updates);
      set({ transactions: get().transactions.map(t => t._id === id ? data.data : t) });
      return data.data;
    } catch (err) {
      throw new Error(err.response?.data?.message || 'Failed to update transaction');
    }
  },

  deleteTransaction: async (id) => {
    try {
      await api.delete(`/transactions/${id}`);
      set({ transactions: get().transactions.filter(t => t._id !== id) });
    } catch (err) {
      throw new Error(err.response?.data?.message || 'Failed to delete transaction');
    }
  },

  fetchCategories: async () => {
    try {
      const { data } = await api.get('/transactions/categories');
      set({ categories: data.data });
    } catch { /* ignore */ }
  },

  setFilters: (newFilters) => {
    set({ filters: { ...get().filters, ...newFilters } });
  },

  clearFilters: () => {
    set({ filters: { type: '', category: '', search: '', startDate: '', endDate: '', paymentMethod: '' } });
  }
}));

export default useTransactionStore;
