import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Search, Filter, Download, X } from 'lucide-react';
import toast from 'react-hot-toast';
import Header from '../components/layout/Header';
import TransactionCard from '../components/transactions/TransactionCard';
import TransactionForm from '../components/transactions/TransactionForm';
import Modal from '../components/common/Modal';
import EmptyState from '../components/common/EmptyState';
import { ListSkeleton } from '../components/common/LoadingSkeleton';
import { mockTransactions } from '../utils/mockData';
import { EXPENSE_CATEGORIES, INCOME_CATEGORIES, PAYMENT_METHODS } from '../utils/constants';
import api from '../utils/api';

export default function Transactions() {
  const [transactions, setTransactions] = useState([]);
  const [pagination, setPagination] = useState({ page: 1, limit: 20, total: 0, pages: 0 });
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editData, setEditData] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const [search, setSearch] = useState('');
  const [filters, setFilters] = useState({ type: '', category: '', paymentMethod: '' });

  const fetchTransactions = useCallback(async (page = 1) => {
    setLoading(true);
    try {
      const params = { page, limit: 20, sort: '-date' };
      if (search) params.search = search;
      if (filters.type) params.type = filters.type;
      if (filters.category) params.category = filters.category;
      if (filters.paymentMethod) params.paymentMethod = filters.paymentMethod;

      const { data } = await api.get('/transactions', { params });
      setTransactions(data.data);
      setPagination(data.pagination);
    } catch {
      setTransactions(mockTransactions);
      setPagination({ page: 1, limit: 20, total: mockTransactions.length, pages: 1 });
    } finally {
      setLoading(false);
    }
  }, [search, filters]);

  useEffect(() => {
    fetchTransactions();
  }, [fetchTransactions]);

  const handleSubmit = async (formData) => {
    setSubmitting(true);
    try {
      if (editData) {
        await api.put(`/transactions/${editData._id}`, formData);
        toast.success('Transaction updated');
      } else {
        await api.post('/transactions', formData);
        toast.success('Transaction added');
      }
      setShowForm(false);
      setEditData(null);
      fetchTransactions();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to save');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`/transactions/${id}`);
      toast.success('Transaction deleted');
      setTransactions(prev => prev.filter(t => t._id !== id));
    } catch {
      toast.error('Failed to delete');
    }
  };

  const handleEdit = (transaction) => {
    setEditData(transaction);
    setShowForm(true);
  };

  const clearFilters = () => {
    setFilters({ type: '', category: '', paymentMethod: '' });
    setSearch('');
  };

  const hasActiveFilters = search || filters.type || filters.category || filters.paymentMethod;
  const allCategories = [...EXPENSE_CATEGORIES, ...INCOME_CATEGORIES];

  return (
    <>
      <Header title="Transactions" subtitle={`${pagination.total} total transactions`} />
      <div className="p-4 lg:p-8 space-y-4">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-surface-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search transactions..."
              className="input-field pl-10"
            />
          </div>
          <div className="flex gap-2">
            <button onClick={() => setShowFilters(!showFilters)} className={`btn-secondary flex items-center gap-2 ${hasActiveFilters ? 'border-primary-500 text-primary-500' : ''}`}>
              <Filter size={16} /> Filters {hasActiveFilters && <span className="w-2 h-2 rounded-full bg-primary-500" />}
            </button>
            <button onClick={() => { setEditData(null); setShowForm(true); }} className="btn-primary flex items-center gap-2">
              <Plus size={16} /> Add
            </button>
          </div>
        </div>

        <AnimatePresence>
          {showFilters && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden"
            >
              <div className="glass-card-static !p-4 flex flex-wrap gap-3 items-end">
                <div className="min-w-[140px]">
                  <label className="text-xs font-medium text-surface-500 mb-1 block">Type</label>
                  <select value={filters.type} onChange={(e) => setFilters({ ...filters, type: e.target.value })} className="input-field !py-2 text-sm">
                    <option value="">All Types</option>
                    <option value="income">Income</option>
                    <option value="expense">Expense</option>
                  </select>
                </div>
                <div className="min-w-[140px]">
                  <label className="text-xs font-medium text-surface-500 mb-1 block">Category</label>
                  <select value={filters.category} onChange={(e) => setFilters({ ...filters, category: e.target.value })} className="input-field !py-2 text-sm">
                    <option value="">All Categories</option>
                    {allCategories.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
                <div className="min-w-[140px]">
                  <label className="text-xs font-medium text-surface-500 mb-1 block">Payment</label>
                  <select value={filters.paymentMethod} onChange={(e) => setFilters({ ...filters, paymentMethod: e.target.value })} className="input-field !py-2 text-sm">
                    <option value="">All Methods</option>
                    {PAYMENT_METHODS.map(m => <option key={m.value} value={m.value}>{m.label}</option>)}
                  </select>
                </div>
                {hasActiveFilters && (
                  <button onClick={clearFilters} className="flex items-center gap-1 text-sm text-red-500 hover:text-red-600 pb-1">
                    <X size={14} /> Clear
                  </button>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {loading ? (
          <ListSkeleton rows={8} />
        ) : transactions.length === 0 ? (
          <EmptyState
            title="No transactions found"
            description={hasActiveFilters ? 'Try adjusting your filters.' : 'Start tracking your finances by adding your first transaction.'}
            actionLabel={!hasActiveFilters ? 'Add Transaction' : undefined}
            onAction={!hasActiveFilters ? () => setShowForm(true) : undefined}
          />
        ) : (
          <>
            <div className="space-y-2">
              <AnimatePresence>
                {transactions.map((t, i) => (
                  <TransactionCard key={t._id} transaction={t} onEdit={handleEdit} onDelete={handleDelete} index={i} />
                ))}
              </AnimatePresence>
            </div>

            {pagination.pages > 1 && (
              <div className="flex justify-center gap-2 pt-4">
                {Array.from({ length: pagination.pages }, (_, i) => (
                  <button
                    key={i}
                    onClick={() => fetchTransactions(i + 1)}
                    className={`w-9 h-9 rounded-lg text-sm font-medium transition-all ${
                      pagination.page === i + 1
                        ? 'gradient-primary text-white shadow-neon'
                        : 'glass hover:bg-surface-100 dark:hover:bg-surface-800'
                    }`}
                  >
                    {i + 1}
                  </button>
                ))}
              </div>
            )}
          </>
        )}
      </div>

      <Modal isOpen={showForm} onClose={() => { setShowForm(false); setEditData(null); }} title={editData ? 'Edit Transaction' : 'Add Transaction'}>
        <TransactionForm initial={editData} onSubmit={handleSubmit} onCancel={() => { setShowForm(false); setEditData(null); }} loading={submitting} />
      </Modal>
    </>
  );
}
