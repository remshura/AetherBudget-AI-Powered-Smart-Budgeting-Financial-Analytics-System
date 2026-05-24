import { motion } from 'framer-motion';
import { Edit2, Trash2, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { formatCurrency } from '../../utils/formatters';

export default function BudgetCard({ budget, onEdit, onDelete, index = 0 }) {
  const pct = budget.limit > 0 ? Math.min((budget.spent / budget.limit) * 100, 100) : 0;
  const remaining = Math.max(budget.limit - budget.spent, 0);
  const isOver = pct >= 90;
  const isWarning = pct >= 70;
  const isGood = pct < 50;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.08 }}
      whileHover={{ y: -4, scale: 1.01 }}
      className="glass-card-static relative overflow-hidden group"
    >
      <div className="absolute top-0 left-0 h-1 w-full" style={{ background: budget.color || '#6366f1' }} />

      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="font-display font-bold text-surface-900 dark:text-white">{budget.category}</h3>
          <p className="text-sm text-surface-500 capitalize">{budget.period} budget</p>
        </div>
        <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
          <button onClick={() => onEdit(budget)} className="p-1.5 rounded-lg hover:bg-surface-100 dark:hover:bg-surface-700">
            <Edit2 size={14} />
          </button>
          <button onClick={() => onDelete(budget._id)} className="p-1.5 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 text-red-500">
            <Trash2 size={14} />
          </button>
        </div>
      </div>

      <div className="flex items-end justify-between mb-3">
        <div>
          <p className="text-2xl font-display font-bold text-surface-900 dark:text-white">{formatCurrency(budget.spent)}</p>
          <p className="text-sm text-surface-500">of {formatCurrency(budget.limit)}</p>
        </div>
        <div className="text-right">
          <div className="flex items-center gap-1">
            {isOver ? <AlertTriangle size={14} className="text-red-500" /> : isGood ? <CheckCircle2 size={14} className="text-emerald-500" /> : null}
            <span className={`text-lg font-bold ${isOver ? 'text-red-500' : isWarning ? 'text-amber-500' : 'text-emerald-500'}`}>
              {pct.toFixed(0)}%
            </span>
          </div>
          <p className="text-xs text-surface-500">{formatCurrency(remaining)} left</p>
        </div>
      </div>

      <div className="h-3 bg-surface-100 dark:bg-surface-800 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 1.2, ease: 'easeOut' }}
          className="h-full rounded-full relative"
          style={{
            background: isOver
              ? 'linear-gradient(90deg, #f59e0b, #ef4444)'
              : isWarning
                ? 'linear-gradient(90deg, #22c55e, #f59e0b)'
                : budget.color || '#6366f1',
            boxShadow: `0 0 12px ${isOver ? 'rgba(239,68,68,0.4)' : `${budget.color}40`}`
          }}
        >
          <div className="absolute right-0 top-0 bottom-0 w-1 bg-white/50 rounded-full" />
        </motion.div>
      </div>

      {isOver && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mt-2 text-xs text-red-500 font-medium"
        >
          Budget almost exceeded! Consider reducing spending.
        </motion.p>
      )}
    </motion.div>
  );
}
