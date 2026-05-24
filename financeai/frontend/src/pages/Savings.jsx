import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Plus, Target, Trophy } from 'lucide-react';
import toast from 'react-hot-toast';
import Header from '../components/layout/Header';
import GoalCard from '../components/savings/GoalCard';
import GoalForm from '../components/savings/GoalForm';
import Modal from '../components/common/Modal';
import EmptyState from '../components/common/EmptyState';
import { ListSkeleton } from '../components/common/LoadingSkeleton';
import { mockSavingsGoals } from '../utils/mockData';
import { formatCurrency } from '../utils/formatters';
import api from '../utils/api';

export default function Savings() {
  const [goals, setGoals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [milestone, setMilestone] = useState(null);

  const fetchGoals = async () => {
    setLoading(true);
    try {
      const { data } = await api.get('/savings-goals');
      setGoals(data.data);
    } catch {
      setGoals(mockSavingsGoals);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchGoals(); }, []);

  const handleCreate = async (formData) => {
    setSubmitting(true);
    try {
      await api.post('/savings-goals', formData);
      toast.success('Goal created!');
      setShowForm(false);
      fetchGoals();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to create goal');
    } finally {
      setSubmitting(false);
    }
  };

  const handleAddFunds = async (id, amount) => {
    try {
      const { data } = await api.post(`/savings-goals/${id}/fund`, { amount });
      toast.success(`$${amount.toFixed(2)} added!`);
      if (data.newMilestones?.length > 0) {
        setMilestone(data.newMilestones[0]);
        setTimeout(() => setMilestone(null), 4000);
      }
      fetchGoals();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to add funds');
    }
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`/savings-goals/${id}`);
      toast.success('Goal deleted');
      setGoals(prev => prev.filter(g => g._id !== id));
    } catch {
      toast.error('Failed to delete');
    }
  };

  const totalSaved = goals.reduce((s, g) => s + g.currentAmount, 0);
  const totalTarget = goals.reduce((s, g) => s + g.targetAmount, 0);
  const completedCount = goals.filter(g => g.isCompleted).length;

  return (
    <>
      <Header title="Savings Goals" subtitle="Track your financial milestones" />
      <div className="p-4 lg:p-8 space-y-6">
        {milestone && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="fixed top-20 right-8 z-50 glass-card-static !p-4 border-2 border-amber-500/30 shadow-2xl"
          >
            <div className="flex items-center gap-3">
              <motion.div animate={{ rotate: [0, 20, -20, 0], scale: [1, 1.2, 1] }} transition={{ duration: 0.5 }}>
                <Trophy size={32} className="text-amber-500" />
              </motion.div>
              <div>
                <p className="font-display font-bold text-surface-900 dark:text-white">Milestone Reached!</p>
                <p className="text-sm text-surface-500">{milestone.label}</p>
              </div>
            </div>
          </motion.div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="glass-card-static text-center">
            <p className="text-sm text-surface-500 mb-1">Total Saved</p>
            <p className="text-2xl font-display font-bold text-emerald-500">{formatCurrency(totalSaved)}</p>
          </div>
          <div className="glass-card-static text-center">
            <p className="text-sm text-surface-500 mb-1">Total Targets</p>
            <p className="text-2xl font-display font-bold text-surface-900 dark:text-white">{formatCurrency(totalTarget)}</p>
          </div>
          <div className="glass-card-static text-center">
            <p className="text-sm text-surface-500 mb-1">Completed</p>
            <p className="text-2xl font-display font-bold text-primary-500">{completedCount}/{goals.length}</p>
          </div>
        </div>

        <div className="flex justify-end">
          <button onClick={() => setShowForm(true)} className="btn-primary flex items-center gap-2">
            <Plus size={16} /> New Goal
          </button>
        </div>

        {loading ? (
          <ListSkeleton rows={3} />
        ) : goals.length === 0 ? (
          <EmptyState icon={Target} title="No savings goals" description="Set your first savings goal to start building your financial future." actionLabel="Create Goal" onAction={() => setShowForm(true)} />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {goals.map((g, i) => (
              <GoalCard key={g._id} goal={g} onAddFunds={handleAddFunds} onDelete={handleDelete} index={i} />
            ))}
          </div>
        )}
      </div>

      <Modal isOpen={showForm} onClose={() => setShowForm(false)} title="Create Savings Goal">
        <GoalForm onSubmit={handleCreate} onCancel={() => setShowForm(false)} loading={submitting} />
      </Modal>
    </>
  );
}
