import { motion } from 'framer-motion';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { getCategoryColor, formatCurrency } from '../../utils/formatters';
import ErrorBoundary from '../common/ErrorBoundary';

const CustomTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null;
  const d = payload[0].payload;
  return (
    <div className="glass-card-static !p-3 !rounded-xl text-sm">
      <p className="font-semibold text-surface-900 dark:text-white">{d.category}</p>
      <p className="text-surface-500">{formatCurrency(d.amount)} ({d.percentage}%)</p>
    </div>
  );
};

export default function CategoryBreakdown({ data = [] }) {
  return (
    <ErrorBoundary fallbackTitle="Chart error">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card-static"
      >
        <h3 className="text-lg font-display font-bold text-surface-900 dark:text-white mb-6">Spending by Category</h3>

        <div className="flex flex-col lg:flex-row items-center gap-6">
          <div className="w-48 h-48">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data}
                  cx="50%"
                  cy="50%"
                  innerRadius={55}
                  outerRadius={80}
                  dataKey="amount"
                  paddingAngle={3}
                  strokeWidth={0}
                >
                  {data.map((entry, i) => (
                    <Cell key={i} fill={getCategoryColor(entry.category)} />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="flex-1 space-y-2 w-full">
            {data.slice(0, 6).map((item, i) => (
              <motion.div
                key={item.category}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                className="flex items-center gap-3"
              >
                <div className="w-3 h-3 rounded-full shrink-0" style={{ background: getCategoryColor(item.category) }} />
                <span className="text-sm text-surface-700 dark:text-surface-300 flex-1 truncate">{item.category}</span>
                <span className="text-sm font-semibold text-surface-900 dark:text-white tabular-nums">{formatCurrency(item.amount)}</span>
                <span className="text-xs text-surface-400 w-10 text-right">{item.percentage}%</span>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    </ErrorBoundary>
  );
}
