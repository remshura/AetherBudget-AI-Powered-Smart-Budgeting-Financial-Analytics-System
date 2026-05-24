import { useState } from 'react';
import { motion } from 'framer-motion';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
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

export default function OverviewChart({ data = [] }) {
  const [activeView, setActiveView] = useState('all');

  const views = [
    { key: 'all', label: 'All' },
    { key: 'income', label: 'Income' },
    { key: 'expense', label: 'Expenses' },
    { key: 'savings', label: 'Savings' }
  ];

  return (
    <ErrorBoundary fallbackTitle="Chart failed to load" fallbackMessage="We couldn't render the overview chart. Try refreshing.">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="glass-card-static"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 gap-4">
          <div>
            <h3 className="text-lg font-display font-bold text-surface-900 dark:text-white">Financial Overview</h3>
            <p className="text-sm text-surface-500">12-month income vs expenses trend</p>
          </div>
          <div className="flex gap-1 p-1 glass rounded-xl">
            {views.map(v => (
              <button
                key={v.key}
                onClick={() => setActiveView(v.key)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                  activeView === v.key ? 'gradient-primary text-white shadow-neon' : 'text-surface-500 hover:text-surface-900 dark:hover:text-white'
                }`}
              >
                {v.label}
              </button>
            ))}
          </div>
        </div>

        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data} margin={{ top: 5, right: 5, left: -20, bottom: 5 }}>
              <defs>
                <linearGradient id="colorIncome" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#22c55e" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#22c55e" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="colorExpense" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#f43f5e" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#f43f5e" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="colorSavings" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.1)" />
              <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="rgba(148,163,184,0.3)" />
              <YAxis tick={{ fontSize: 12 }} stroke="rgba(148,163,184,0.3)" tickFormatter={(v) => `$${(v / 1000).toFixed(0)}K`} />
              <Tooltip content={<CustomTooltip />} />
              <Legend />
              {(activeView === 'all' || activeView === 'income') && (
                <Area type="monotone" dataKey="income" stroke="#22c55e" strokeWidth={2.5} fill="url(#colorIncome)" name="Income" />
              )}
              {(activeView === 'all' || activeView === 'expense') && (
                <Area type="monotone" dataKey="expense" stroke="#f43f5e" strokeWidth={2.5} fill="url(#colorExpense)" name="Expenses" />
              )}
              {(activeView === 'all' || activeView === 'savings') && (
                <Area type="monotone" dataKey="savings" stroke="#6366f1" strokeWidth={2.5} fill="url(#colorSavings)" name="Savings" />
              )}
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </motion.div>
    </ErrorBoundary>
  );
}
