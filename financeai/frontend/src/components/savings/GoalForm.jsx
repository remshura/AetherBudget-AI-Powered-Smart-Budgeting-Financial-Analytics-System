import { useState } from 'react';
import { CHART_COLORS } from '../../utils/constants';

export default function GoalForm({ onSubmit, onCancel, loading }) {
  const [form, setForm] = useState({
    name: '',
    targetAmount: '',
    deadline: '',
    color: '#10b981'
  });
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Name is required';
    if (!form.targetAmount || parseFloat(form.targetAmount) < 1) e.targetAmount = 'Valid target required';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate() || loading) return;
    onSubmit({
      ...form,
      targetAmount: parseFloat(form.targetAmount),
      deadline: form.deadline || null
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-surface-700 dark:text-surface-300 mb-1">Goal Name</label>
        <input
          type="text"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          className={`input-field ${errors.name ? 'border-red-500' : ''}`}
          placeholder="e.g., Emergency Fund, Vacation"
          maxLength={100}
        />
        {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
      </div>

      <div>
        <label className="block text-sm font-medium text-surface-700 dark:text-surface-300 mb-1">Target Amount</label>
        <input
          type="number"
          step="1"
          min="1"
          value={form.targetAmount}
          onChange={(e) => setForm({ ...form, targetAmount: e.target.value })}
          className={`input-field text-xl font-bold ${errors.targetAmount ? 'border-red-500' : ''}`}
          placeholder="10000"
        />
        {errors.targetAmount && <p className="text-red-500 text-xs mt-1">{errors.targetAmount}</p>}
      </div>

      <div>
        <label className="block text-sm font-medium text-surface-700 dark:text-surface-300 mb-1">Deadline (optional)</label>
        <input
          type="date"
          value={form.deadline}
          onChange={(e) => setForm({ ...form, deadline: e.target.value })}
          className="input-field"
        />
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
          {loading ? 'Creating...' : 'Create Goal'}
        </button>
        {onCancel && <button type="button" onClick={onCancel} className="btn-secondary">Cancel</button>}
      </div>
    </form>
  );
}
