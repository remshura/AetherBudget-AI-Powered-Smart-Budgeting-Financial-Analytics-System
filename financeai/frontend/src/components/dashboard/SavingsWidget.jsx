import { motion } from 'framer-motion';
import { Target, ArrowRight, CheckCircle2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { formatCurrency } from '../../utils/formatters';

export default function SavingsWidget({ goals = [] }) {
  const navigate = useNavigate();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5 }}
      className="glass-card-static"
    >
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-display font-bold text-surface-900 dark:text-white">Savings Goals</h3>
        <button
          onClick={() => navigate('/savings')}
          className="flex items-center gap-1 text-sm text-primary-500 hover:text-primary-600 font-medium transition-colors"
        >
          View All <ArrowRight size={14} />
        </button>
      </div>

      <div className="space-y-4">
        {goals.slice(0, 3).map((goal, i) => {
          const pct = goal.targetAmount > 0 ? Math.min((goal.currentAmount / goal.targetAmount) * 100, 100) : 0;

          return (
            <motion.div
              key={goal._id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1 * i }}
              className="p-3 rounded-xl bg-surface-50 dark:bg-surface-800/50"
            >
              <div className="flex items-center gap-3 mb-2">
                <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: `${goal.color}20` }}>
                  {goal.isCompleted ? (
                    <CheckCircle2 size={16} style={{ color: goal.color }} />
                  ) : (
                    <Target size={16} style={{ color: goal.color }} />
                  )}
                </div>
                <div className="flex-1">
                  <p className="text-sm font-semibold text-surface-900 dark:text-white">{goal.name}</p>
                  <p className="text-xs text-surface-500">
                    {formatCurrency(goal.currentAmount)} of {formatCurrency(goal.targetAmount)}
                  </p>
                </div>
                <span className="text-sm font-bold" style={{ color: goal.color }}>{pct.toFixed(0)}%</span>
              </div>
              <div className="h-1.5 bg-surface-200 dark:bg-surface-700 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${pct}%` }}
                  transition={{ duration: 1.2, delay: 0.3 + i * 0.1 }}
                  className="h-full rounded-full"
                  style={{ background: goal.color }}
                />
              </div>
            </motion.div>
          );
        })}
      </div>

      {goals.length === 0 && (
        <div className="text-center py-6 text-surface-400">
          <Target size={24} className="mx-auto mb-2 opacity-50" />
          <p className="text-sm">No savings goals yet</p>
        </div>
      )}
    </motion.div>
  );
}
