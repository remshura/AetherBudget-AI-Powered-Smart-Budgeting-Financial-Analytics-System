import { motion } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import ErrorBoundary from '../common/ErrorBoundary';

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="glass-card-static !p-3 !rounded-xl text-sm">
      <p className="font-semibold text-surface-900 dark:text-white mb-1">{label}</p>
      <p className="text-primary-500">${payload[0].value.toLocaleString()}</p>
      <p className="text-xs text-surface-400">{payload[0].payload.count} transactions</p>
    </div>
  );
};

export default function SpendingChart({ data = [], title = 'Daily Spending' }) {
  return (
    <ErrorBoundary fallbackTitle="Chart error">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card-static"
      >
        <h3 className="text-lg font-display font-bold text-surface-900 dark:text-white mb-6">{title}</h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} margin={{ top: 5, right: 5, left: -20, bottom: 5 }}>
              <defs>
                <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#6366f1" stopOpacity={0.9} />
                  <stop offset="95%" stopColor="#6366f1" stopOpacity={0.4} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.1)" />
              <XAxis
                dataKey="date"
                tick={{ fontSize: 10 }}
                stroke="rgba(148,163,184,0.3)"
                tickFormatter={(v) => new Date(v).getDate()}
              />
              <YAxis tick={{ fontSize: 11 }} stroke="rgba(148,163,184,0.3)" tickFormatter={(v) => `$${v}`} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="amount" fill="url(#barGradient)" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </motion.div>
    </ErrorBoundary>
  );
}
