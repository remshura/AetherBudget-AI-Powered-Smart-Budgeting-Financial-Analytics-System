import { motion } from 'framer-motion';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import ErrorBoundary from '../common/ErrorBoundary';

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="glass-card-static !p-3 !rounded-xl text-sm">
      <p className="font-semibold text-surface-900 dark:text-white mb-1">{label}</p>
      {payload.map((item, i) => (
        <p key={i} className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full" style={{ background: item.color }} />
          <span className="text-surface-500">{item.name}:</span>
          <span className="font-semibold" style={{ color: item.color }}>${item.value.toLocaleString()}</span>
        </p>
      ))}
    </div>
  );
};

export default function TrendChart({ data = [] }) {
  return (
    <ErrorBoundary fallbackTitle="Chart error">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card-static"
      >
        <h3 className="text-lg font-display font-bold text-surface-900 dark:text-white mb-6">Savings Trend</h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data} margin={{ top: 5, right: 5, left: -20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.1)" />
              <XAxis dataKey="month" tick={{ fontSize: 11 }} stroke="rgba(148,163,184,0.3)" />
              <YAxis tick={{ fontSize: 11 }} stroke="rgba(148,163,184,0.3)" tickFormatter={(v) => `$${(v / 1000).toFixed(0)}K`} />
              <Tooltip content={<CustomTooltip />} />
              <Line type="monotone" dataKey="savings" stroke="#6366f1" strokeWidth={3} dot={{ fill: '#6366f1', r: 4 }} activeDot={{ r: 6, fill: '#6366f1', stroke: '#fff', strokeWidth: 2 }} name="Savings" />
              <Line type="monotone" dataKey="income" stroke="#22c55e" strokeWidth={2} strokeDasharray="5 5" dot={false} name="Income" />
              <Line type="monotone" dataKey="expense" stroke="#f43f5e" strokeWidth={2} strokeDasharray="5 5" dot={false} name="Expenses" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </motion.div>
    </ErrorBoundary>
  );
}
