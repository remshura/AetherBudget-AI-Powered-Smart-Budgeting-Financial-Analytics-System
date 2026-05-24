import { motion } from 'framer-motion';

export default function HeatmapCalendar({ data = [] }) {
  const maxAmount = Math.max(...data.map(d => d.amount), 1);

  const getIntensity = (amount) => {
    if (amount === 0) return 'bg-surface-100 dark:bg-surface-800';
    const ratio = amount / maxAmount;
    if (ratio > 0.75) return 'bg-primary-600';
    if (ratio > 0.5) return 'bg-primary-500';
    if (ratio > 0.25) return 'bg-primary-400';
    return 'bg-primary-300';
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-card-static"
    >
      <h3 className="text-lg font-display font-bold text-surface-900 dark:text-white mb-4">Spending Heatmap</h3>
      <p className="text-sm text-surface-500 mb-4">Last 30 days activity</p>

      <div className="grid grid-cols-7 gap-1.5">
        {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((d, i) => (
          <div key={i} className="text-center text-xs font-medium text-surface-400 py-1">{d}</div>
        ))}

        {data.slice(-28).map((day, i) => (
          <motion.div
            key={day.date}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: i * 0.02 }}
            className={`aspect-square rounded-lg ${getIntensity(day.amount)} cursor-pointer transition-all hover:ring-2 hover:ring-primary-500/50`}
            title={`${day.date}: $${day.amount}`}
          />
        ))}
      </div>

      <div className="flex items-center gap-2 mt-4 justify-end">
        <span className="text-xs text-surface-400">Less</span>
        <div className="flex gap-1">
          {['bg-surface-100 dark:bg-surface-800', 'bg-primary-300', 'bg-primary-400', 'bg-primary-500', 'bg-primary-600'].map((cls, i) => (
            <div key={i} className={`w-3 h-3 rounded ${cls}`} />
          ))}
        </div>
        <span className="text-xs text-surface-400">More</span>
      </div>
    </motion.div>
  );
}
