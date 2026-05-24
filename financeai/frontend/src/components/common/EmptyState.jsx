import { motion } from 'framer-motion';
import { Inbox, Plus } from 'lucide-react';

export default function EmptyState({ icon: Icon = Inbox, title = 'No data yet', description = 'Get started by adding your first item.', actionLabel, onAction }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col items-center justify-center py-16 px-4 text-center"
    >
      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}
        className="w-20 h-20 rounded-2xl gradient-primary flex items-center justify-center mb-6 shadow-neon"
      >
        <Icon size={36} className="text-white" />
      </motion.div>
      <h3 className="text-xl font-display font-bold text-surface-900 dark:text-white mb-2">{title}</h3>
      <p className="text-surface-500 dark:text-surface-400 max-w-sm mb-6">{description}</p>
      {actionLabel && onAction && (
        <button onClick={onAction} className="btn-primary flex items-center gap-2">
          <Plus size={18} />
          {actionLabel}
        </button>
      )}
    </motion.div>
  );
}
