import { motion } from 'framer-motion';
import { ArrowRight, AlertTriangle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { formatCurrency } from '../../utils/formatters';

export default function BudgetProgress({ budgets = [] }) {
  const navigate = useNavigate();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4 }}
      className="glass-card-static"
    >
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-display font-bold text-surface-900 dark:text-white">Budget Status</h3>
        <button
          onClick={() => navigate('/budgets')}
          className="flex items-center gap-1 text-sm text-primary-500 hover:text-primary-600 font-medium transition-colors"
        >
          Manage <ArrowRight size={14} />
        </button>
      </div>

      <div className="space-y-4">
        {budgets.slice(0, 5).map((budget, i) => {
          const pct = budget.limit > 0 ? Math.min((budget.spent / budget.limit) * 100, 100) : 0;
          const isOver = pct >= 90;
          const isWarning = pct >= 70;

          return (
            <motion.div
              key={budget._id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.1 * i }}
            >
              <div className="flex items-center justify-between mb-1.5">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium text-surface-900 dark:text-white">{budget.category}</span>
                  {isOver && <AlertTriangle size={14} className="text-red-500" />}
                </div>
                <span className="text-xs text-surface-500 tabular-nums">
                  {formatCurrency(budget.spent)} / {formatCurrency(budget.limit)}
                </span>
              </div>
              <div className="h-2 bg-surface-100 dark:bg-surface-800 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${pct}%` }}
                  transition={{ duration: 1, delay: 0.2 + i * 0.1, ease: 'easeOut' }}
                  className="h-full rounded-full"
                  style={{
                    background: isOver ? '#ef4444' : isWarning ? '#f59e0b' : budget.color || '#6366f1',
                    boxShadow: isOver ? '0 0 10px rgba(239,68,68,0.5)' : 'none'
                  }}
                />
              </div>
            </motion.div>
          );
        })}
      </div>

      {budgets.length === 0 && (
        <div className="text-center py-8 text-surface-400">
          <p className="text-sm">No budgets set</p>
        </div>
      )}
    </motion.div>
  );
}
