import { useState, useEffect } from 'react';
import { EXPENSE_CATEGORIES } from '../../utils/constants';
import { CHART_COLORS } from '../../utils/constants';

export default function BudgetForm({ initial, onSubmit, onCancel, loading }) {
  const [form, setForm] = useState({
    category: '',
    limit: '',
    period: 'monthly',
    alertThreshold: 80,
    color: CHART_COLORS[0]
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (initial) setForm({ ...initial, limit: String(initial.limit) });
  }, [initial]);

  const validate = () => {
    const e = {};
    if (!form.category) e.category = 'Category is required';
    if (!form.limit || parseFloat(form.limit) < 1) e.limit = 'Valid limit required';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate() || loading) return;
    onSubmit({ ...form, limit: parseFloat(form.limit), alertThreshold: parseInt(form.alertThreshold) });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-surface-700 dark:text-surface-300 mb-1">Category</label>
        <select
          value={form.category}
          onChange={(e) => setForm({ ...form, category: e.target.value })}
          className={`input-field ${errors.category ? 'border-red-500' : ''}`}
          disabled={!!initial}
        >
          <option value="">Select category</option>
          {EXPENSE_CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
        {errors.category && <p className="text-red-500 text-xs mt-1">{errors.category}</p>}
      </div>

      <div>
        <label className="block text-sm font-medium text-surface-700 dark:text-surface-300 mb-1">Budget Limit</label>
        <input
          type="number"
          step="1"
          min="1"
          value={form.limit}
          onChange={(e) => setForm({ ...form, limit: e.target.value })}
          className={`input-field text-xl font-bold ${errors.limit ? 'border-red-500' : ''}`}
          placeholder="500"
        />
        {errors.limit && <p className="text-red-500 text-xs mt-1">{errors.limit}</p>}
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-surface-700 dark:text-surface-300 mb-1">Period</label>
          <select value={form.period} onChange={(e) => setForm({ ...form, period: e.target.value })} className="input-field">
            <option value="weekly">Weekly</option>
            <option value="monthly">Monthly</option>
            <option value="yearly">Yearly</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-surface-700 dark:text-surface-300 mb-1">Alert at (%)</label>
          <input
            type="number"
            min="10"
            max="100"
            value={form.alertThreshold}
            onChange={(e) => setForm({ ...form, alertThreshold: e.target.value })}
            className="input-field"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-surface-700 dark:text-surface-300 mb-1">Color</label>
        <div className="flex gap-2 flex-wrap">
          {CHART_COLORS.map(c => (
            <button
              key={c}
              type="button"
              onClick={() => setForm({ ...form, color: c })}
              className={`w-8 h-8 rounded-lg transition-all ${form.color === c ? 'ring-2 ring-offset-2 ring-primary-500 scale-110' : 'hover:scale-105'}`}
              style={{ background: c }}
            />
          ))}
        </div>
      </div>

      <div className="flex gap-3 pt-2">
        <button type="submit" disabled={loading} className="btn-primary flex-1">
          {loading ? 'Saving...' : initial ? 'Update Budget' : 'Create Budget'}
        </button>
        {onCancel && <button type="button" onClick={onCancel} className="btn-secondary">Cancel</button>}
      </div>
    </form>
  );
}
