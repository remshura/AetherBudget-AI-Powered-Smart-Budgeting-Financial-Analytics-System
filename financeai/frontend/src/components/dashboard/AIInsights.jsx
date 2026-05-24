import { motion } from 'framer-motion';
import { Sparkles, TrendingUp, TrendingDown, AlertTriangle, AlertCircle, PieChart, Target, Zap, Calendar, Info } from 'lucide-react';

const iconMap = {
  'trending-up': TrendingUp,
  'trending-down': TrendingDown,
  'alert-triangle': AlertTriangle,
  'alert-circle': AlertCircle,
  'pie-chart': PieChart,
  'target': Target,
  'zap': Zap,
  'calendar': Calendar,
  'info': Info
};

const typeStyles = {
  warning: { bg: 'bg-amber-500/10', border: 'border-amber-500/20', text: 'text-amber-500' },
  danger: { bg: 'bg-red-500/10', border: 'border-red-500/20', text: 'text-red-500' },
  success: { bg: 'bg-emerald-500/10', border: 'border-emerald-500/20', text: 'text-emerald-500' },
  info: { bg: 'bg-blue-500/10', border: 'border-blue-500/20', text: 'text-blue-500' }
};

export default function AIInsights({ insights = [] }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4 }}
      className="glass-card-static"
    >
      <div className="flex items-center gap-2 mb-4">
        <div className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center shadow-neon">
          <Sparkles size={16} className="text-white" />
        </div>
        <div>
          <h3 className="text-lg font-display font-bold text-surface-900 dark:text-white">AI Insights</h3>
          <p className="text-xs text-surface-500">Smart analysis of your finances</p>
        </div>
      </div>

      <div className="space-y-3 max-h-[500px] overflow-y-auto pr-1">
        {insights.map((insight, i) => {
          const Icon = iconMap[insight.icon] || Info;
          const styles = typeStyles[insight.type] || typeStyles.info;

          return (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 * i }}
              className={`p-3 rounded-xl border ${styles.bg} ${styles.border} hover:scale-[1.01] transition-transform`}
            >
              <div className="flex items-start gap-3">
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${styles.bg}`}>
                  <Icon size={16} className={styles.text} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-surface-900 dark:text-white">{insight.title}</p>
                  <p className="text-xs text-surface-500 dark:text-surface-400 mt-0.5 leading-relaxed">{insight.message}</p>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {insights.length === 0 && (
        <div className="text-center py-8">
          <Sparkles size={24} className="mx-auto mb-2 text-primary-500 opacity-50" />
          <p className="text-sm text-surface-400">Add more transactions for AI insights</p>
        </div>
      )}
    </motion.div>
  );
}
