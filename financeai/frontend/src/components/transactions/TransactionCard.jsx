import { motion } from 'framer-motion';
import { ArrowUpRight, ArrowDownRight, MoreVertical, Edit2, Trash2, Repeat } from 'lucide-react';
import { useState } from 'react';
import { formatFullCurrency, formatDate, getCategoryColor, paymentMethodLabels } from '../../utils/formatters';

export default function TransactionCard({ transaction, onEdit, onDelete, index = 0 }) {
  const [showMenu, setShowMenu] = useState(false);
  const t = transaction;
  const isIncome = t.type === 'income';
  const color = getCategoryColor(t.category);

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: -100 }}
      transition={{ delay: index * 0.03 }}
      layout
      className="glass-card-static !p-4 flex items-center gap-4 group hover:scale-[1.01] transition-all"
    >
      <div className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0" style={{ background: `${color}15` }}>
        {isIncome
          ? <ArrowDownRight size={20} style={{ color }} />
          : <ArrowUpRight size={20} style={{ color }} />
        }
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <p className="text-sm font-semibold text-surface-900 dark:text-white truncate">{t.description}</p>
          {t.isRecurring && <Repeat size={12} className="text-primary-500 shrink-0" />}
        </div>
        <div className="flex items-center gap-2 mt-0.5">
          <span className="text-xs px-2 py-0.5 rounded-full font-medium" style={{ background: `${color}15`, color }}>
            {t.category}
          </span>
          <span className="text-xs text-surface-400">{paymentMethodLabels[t.paymentMethod] || t.paymentMethod}</span>
          <span className="text-xs text-surface-400 hidden sm:inline">&middot; {formatDate(t.date)}</span>
        </div>
      </div>

      <span className={`text-base font-bold tabular-nums whitespace-nowrap ${isIncome ? 'text-emerald-500' : 'text-surface-900 dark:text-white'}`}>
        {isIncome ? '+' : '-'}{formatFullCurrency(t.amount)}
      </span>

      <div className="relative">
        <button
          onClick={() => setShowMenu(!showMenu)}
          className="p-1.5 rounded-lg opacity-0 group-hover:opacity-100 hover:bg-surface-100 dark:hover:bg-surface-700 transition-all"
        >
          <MoreVertical size={16} />
        </button>
        {showMenu && (
          <>
            <div className="fixed inset-0 z-10" onClick={() => setShowMenu(false)} />
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="absolute right-0 top-8 z-20 w-36 glass-card-static !p-1 shadow-lg"
            >
              <button
                onClick={() => { onEdit(t); setShowMenu(false); }}
                className="flex items-center gap-2 w-full px-3 py-2 text-sm rounded-lg hover:bg-surface-100 dark:hover:bg-surface-700 transition-colors"
              >
                <Edit2 size={14} /> Edit
              </button>
              <button
                onClick={() => { onDelete(t._id); setShowMenu(false); }}
                className="flex items-center gap-2 w-full px-3 py-2 text-sm text-red-500 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
              >
                <Trash2 size={14} /> Delete
              </button>
            </motion.div>
          </>
        )}
      </div>
    </motion.div>
  );
}
