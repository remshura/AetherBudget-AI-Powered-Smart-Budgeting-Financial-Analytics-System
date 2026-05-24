import { useState, useEffect } from 'react';
import { Plus, PiggyBank } from 'lucide-react';
import toast from 'react-hot-toast';
import Header from '../components/layout/Header';
import BudgetCard from '../components/budgets/BudgetCard';
import BudgetForm from '../components/budgets/BudgetForm';
import Modal from '../components/common/Modal';
import EmptyState from '../components/common/EmptyState';
import { ListSkeleton } from '../components/common/LoadingSkeleton';
import { mockBudgets } from '../utils/mockData';
import { formatCurrency } from '../utils/formatters';
import api from '../utils/api';

export default function Budgets() {
  const [budgets, setBudgets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editData, setEditData] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const fetchBudgets = async () => {
    setLoading(true);
    try {
      const { data } = await api.get('/budgets');
      setBudgets(data.data);
    } catch {
      setBudgets(mockBudgets);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchBudgets(); }, []);

  const handleSubmit = async (formData) => {
    setSubmitting(true);
    try {
      if (editData) {
        await api.put(`/budgets/${editData._id}`, formData);
        toast.success('Budget updated');
      } else {
        await api.post('/budgets', formData);
        toast.success('Budget created');
      }
      setShowForm(false);
      setEditData(null);
      fetchBudgets();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to save');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`/budgets/${id}`);
      toast.success('Budget deleted');
      setBudgets(prev => prev.filter(b => b._id !== id));
    } catch {
      toast.error('Failed to delete');
    }
  };

  const totalBudget = budgets.reduce((s, b) => s + b.limit, 0);
  const totalSpent = budgets.reduce((s, b) => s + (b.spent || 0), 0);
  const overBudget = budgets.filter(b => b.limit > 0 && (b.spent / b.limit) >= 0.9).length;

  return (
    <>
      <Header title="Budgets" subtitle="Manage your spending limits" />
      <div className="p-4 lg:p-8 space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="glass-card-static text-center">
            <p className="text-sm text-surface-500 mb-1">Total Budget</p>
            <p className="text-2xl font-display font-bold text-surface-900 dark:text-white">{formatCurrency(totalBudget)}</p>
          </div>
          <div className="glass-card-static text-center">
            <p className="text-sm text-surface-500 mb-1">Total Spent</p>
            <p className="text-2xl font-display font-bold text-surface-900 dark:text-white">{formatCurrency(totalSpent)}</p>
          </div>
          <div className="glass-card-static text-center">
            <p className="text-sm text-surface-500 mb-1">Alerts</p>
            <p className={`text-2xl font-display font-bold ${overBudget > 0 ? 'text-red-500' : 'text-emerald-500'}`}>{overBudget}</p>
          </div>
        </div>

        <div className="flex justify-end">
          <button onClick={() => { setEditData(null); setShowForm(true); }} className="btn-primary flex items-center gap-2">
            <Plus size={16} /> New Budget
          </button>
        </div>

        {loading ? (
          <ListSkeleton rows={4} />
        ) : budgets.length === 0 ? (
          <EmptyState icon={PiggyBank} title="No budgets yet" description="Create your first budget to start tracking spending limits." actionLabel="Create Budget" onAction={() => setShowForm(true)} />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {budgets.map((b, i) => (
              <BudgetCard key={b._id} budget={b} onEdit={(b) => { setEditData(b); setShowForm(true); }} onDelete={handleDelete} index={i} />
            ))}
          </div>
        )}
      </div>

      <Modal isOpen={showForm} onClose={() => { setShowForm(false); setEditData(null); }} title={editData ? 'Edit Budget' : 'Create Budget'}>
        <BudgetForm initial={editData} onSubmit={handleSubmit} onCancel={() => { setShowForm(false); setEditData(null); }} loading={submitting} />
      </Modal>
    </>
  );
}
