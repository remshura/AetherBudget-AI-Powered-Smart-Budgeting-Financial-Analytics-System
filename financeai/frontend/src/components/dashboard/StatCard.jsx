import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown } from 'lucide-react';
import AnimatedCounter from '../common/AnimatedCounter';

export default function StatCard({ title, value, prefix = '$', change, changeLabel, icon: Icon, color = 'primary', delay = 0 }) {
  const isPositive = change >= 0;

  const colorMap = {
    primary: 'from-primary-500 to-primary-700',
    green: 'from-emerald-500 to-emerald-700',
    amber: 'from-amber-500 to-orange-600',
    rose: 'from-rose-500 to-rose-700',
    blue: 'from-blue-500 to-blue-700',
    purple: 'from-purple-500 to-purple-700'
  };

  const glowMap = {
    primary: 'shadow-[0_0_20px_rgba(99,102,241,0.3)]',
    green: 'shadow-[0_0_20px_rgba(16,185,129,0.3)]',
    amber: 'shadow-[0_0_20px_rgba(245,158,11,0.3)]',
    rose: 'shadow-[0_0_20px_rgba(244,63,94,0.3)]',
    blue: 'shadow-[0_0_20px_rgba(59,130,246,0.3)]',
    purple: 'shadow-[0_0_20px_rgba(139,92,246,0.3)]'
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: delay * 0.1, duration: 0.5 }}
      whileHover={{ scale: 1.02, y: -4 }}
      className="glass-card-static relative overflow-hidden group cursor-default"
    >
      <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br opacity-5 group-hover:opacity-10 transition-opacity rounded-full -translate-y-8 translate-x-8" />

      <div className="flex items-center justify-between mb-4">
        <span className="text-sm font-medium text-surface-500 dark:text-surface-400">{title}</span>
        <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${colorMap[color]} flex items-center justify-center ${glowMap[color]}`}>
          <Icon size={20} className="text-white" />
        </div>
      </div>

      <AnimatedCounter
        value={value}
        prefix={prefix}
        decimals={value < 100 ? 2 : 0}
        className="text-2xl lg:text-3xl font-display font-bold text-surface-900 dark:text-white block mb-2"
      />

      {change !== undefined && (
        <div className="flex items-center gap-2">
          <span className={`flex items-center gap-1 text-sm font-medium ${isPositive ? 'text-emerald-500' : 'text-rose-500'}`}>
            {isPositive ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
            {isPositive ? '+' : ''}{change}%
          </span>
          <span className="text-xs text-surface-400">{changeLabel || 'vs last month'}</span>
        </div>
      )}
    </motion.div>
  );
}
