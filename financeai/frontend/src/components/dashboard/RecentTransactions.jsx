import { motion } from 'framer-motion';
import { ArrowUpRight, ArrowDownRight, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { formatCurrency, formatRelativeDate, getCategoryColor } from '../../utils/formatters';

export default function RecentTransactions({ transactions = [] }) {
  const navigate = useNavigate();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
      className="glass-card-static"
    >
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-display font-bold text-surface-900 dark:text-white">Recent Transactions</h3>
        <button
          onClick={() => navigate('/transactions')}
          className="flex items-center gap-1 text-sm text-primary-500 hover:text-primary-600 font-medium transition-colors"
        >
          View All <ArrowRight size={14} />
        </button>
      </div>

      <div className="space-y-2">
        {transactions.slice(0, 6).map((t, i) => (
          <motion.div
            key={t._id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 * i }}
            whileHover={{ x: 4 }}
            className="flex items-center gap-3 p-3 rounded-xl hover:bg-surface-50 dark:hover:bg-surface-800/50 transition-all cursor-pointer"
          >
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
              style={{ background: `${getCategoryColor(t.category)}20` }}
            >
              {t.type === 'income'
                ? <ArrowDownRight size={18} style={{ color: getCategoryColor(t.category) }} />
                : <ArrowUpRight size={18} style={{ color: getCategoryColor(t.category) }} />
              }
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-surface-900 dark:text-white truncate">{t.description}</p>
              <p className="text-xs text-surface-500">{t.category} &middot; {formatRelativeDate(t.date)}</p>
            </div>
            <span className={`text-sm font-bold tabular-nums ${t.type === 'income' ? 'text-emerald-500' : 'text-surface-900 dark:text-white'}`}>
              {t.type === 'income' ? '+' : '-'}{formatCurrency(t.amount)}
            </span>
          </motion.div>
        ))}
      </div>

      {transactions.length === 0 && (
        <div className="text-center py-8 text-surface-400">
          <p className="text-sm">No transactions yet</p>
        </div>
      )}
    </motion.div>
  );
}
