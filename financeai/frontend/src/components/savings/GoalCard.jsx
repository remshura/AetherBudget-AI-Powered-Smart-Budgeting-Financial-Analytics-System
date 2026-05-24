import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Target, Trash2, Plus, CheckCircle2, Calendar, Trophy } from 'lucide-react';
import { formatCurrency, formatDate } from '../../utils/formatters';

export default function GoalCard({ goal, onAddFunds, onDelete, index = 0 }) {
  const [showFund, setShowFund] = useState(false);
  const [amount, setAmount] = useState('');
  const pct = goal.targetAmount > 0 ? Math.min((goal.currentAmount / goal.targetAmount) * 100, 100) : 0;
  const remaining = Math.max(goal.targetAmount - goal.currentAmount, 0);

  const handleFund = () => {
    const val = parseFloat(amount);
    if (val > 0) {
      onAddFunds(goal._id, val);
      setAmount('');
      setShowFund(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      whileHover={{ y: -4 }}
      className={`glass-card-static relative overflow-hidden ${goal.isCompleted ? 'ring-2 ring-emerald-500/30' : ''}`}
    >
      {goal.isCompleted && (
        <div className="absolute top-3 right-3">
          <motion.div animate={{ rotate: [0, 10, -10, 0] }} transition={{ repeat: Infinity, duration: 2 }}>
            <Trophy size={24} className="text-amber-500" />
          </motion.div>
        </div>
      )}

      <div className="flex items-center gap-3 mb-4">
        <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ background: `${goal.color}20` }}>
          {goal.isCompleted ? (
            <CheckCircle2 size={24} style={{ color: goal.color }} />
          ) : (
            <Target size={24} style={{ color: goal.color }} />
          )}
        </div>
        <div className="flex-1">
          <h3 className="font-display font-bold text-surface-900 dark:text-white">{goal.name}</h3>
          {goal.deadline && (
            <div className="flex items-center gap-1 text-xs text-surface-500">
              <Calendar size={12} />
              <span>Due {formatDate(goal.deadline)}</span>
            </div>
          )}
        </div>
      </div>

      <div className="flex items-end justify-between mb-3">
        <div>
          <p className="text-3xl font-display font-bold" style={{ color: goal.color }}>
            {formatCurrency(goal.currentAmount)}
          </p>
          <p className="text-sm text-surface-500">of {formatCurrency(goal.targetAmount)}</p>
        </div>
        <span className="text-2xl font-bold text-surface-900 dark:text-white">{pct.toFixed(0)}%</span>
      </div>

      <div className="h-3 bg-surface-100 dark:bg-surface-800 rounded-full overflow-hidden mb-4 relative">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 1.5, ease: 'easeOut' }}
          className="h-full rounded-full"
          style={{ background: goal.color, boxShadow: `0 0 15px ${goal.color}60` }}
        />
        {goal.milestones?.map(m => (
          <div
            key={m.percentage}
            className="absolute top-0 bottom-0 w-0.5 bg-white/30"
            style={{ left: `${m.percentage}%` }}
          />
        ))}
      </div>

      <div className="flex gap-2 flex-wrap mb-4">
        {goal.milestones?.map((m, i) => (
          <div
            key={i}
            className={`text-xs px-2 py-1 rounded-full ${
              m.reached
                ? 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/20'
                : 'bg-surface-100 dark:bg-surface-800 text-surface-400 border border-surface-200 dark:border-surface-700'
            }`}
          >
            {m.reached && <CheckCircle2 size={10} className="inline mr-1" />}
            {m.percentage}%
          </div>
        ))}
      </div>

      {!goal.isCompleted && (
        <div className="flex gap-2">
          <button onClick={() => setShowFund(!showFund)} className="btn-primary flex-1 !py-2 text-sm flex items-center justify-center gap-1">
            <Plus size={16} /> Add Funds
          </button>
          <button onClick={() => onDelete(goal._id)} className="p-2 rounded-xl hover:bg-red-50 dark:hover:bg-red-900/20 text-red-500 transition-colors">
            <Trash2 size={16} />
          </button>
        </div>
      )}

      <AnimatePresence>
        {showFund && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <div className="flex gap-2 mt-3 pt-3 border-t border-surface-200 dark:border-surface-700">
              <input
                type="number"
                min="0.01"
                step="0.01"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="input-field !py-2 flex-1"
                placeholder={`${formatCurrency(remaining)} remaining`}
              />
              <button onClick={handleFund} className="btn-primary !py-2 !px-4 text-sm">Save</button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {goal.isCompleted && (
        <p className="text-center text-sm text-emerald-500 font-medium mt-2">
          Goal completed {goal.completedAt ? formatDate(goal.completedAt) : ''}!
        </p>
      )}
    </motion.div>
  );
}
