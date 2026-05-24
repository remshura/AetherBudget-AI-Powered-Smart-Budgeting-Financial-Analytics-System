import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { EXPENSE_CATEGORIES, INCOME_CATEGORIES, PAYMENT_METHODS, RECURRING_OPTIONS } from '../../utils/constants';
import { validateAmount, validateRequired } from '../../utils/validators';

export default function TransactionForm({ initial, onSubmit, onCancel, loading }) {
  const [form, setForm] = useState({
    type: 'expense',
    amount: '',
    category: '',
    description: '',
    notes: '',
    paymentMethod: 'credit_card',
    date: new Date().toISOString().split('T')[0],
    isRecurring: false,
    recurringInterval: null
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (initial) {
      setForm({
        ...initial,
        amount: String(initial.amount),
        date: initial.date ? new Date(initial.date).toISOString().split('T')[0] : new Date().toISOString().split('T')[0]
      });
    }
  }, [initial]);

  const categories = form.type === 'income' ? INCOME_CATEGORIES : EXPENSE_CATEGORIES;

  const validate = () => {
    const e = {};
    const amtErr = validateAmount(form.amount);
    if (amtErr) e.amount = amtErr;
    const catErr = validateRequired(form.category, 'Category');
    if (catErr) e.category = catErr;
    const descErr = validateRequired(form.description, 'Description');
    if (descErr) e.description = descErr;
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate() || loading) return;
    onSubmit({
      ...form,
      amount: parseFloat(form.amount),
      recurringInterval: form.isRecurring ? form.recurringInterval : null
    });
  };

  const update = (field, value) => {
    setForm(prev => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors(prev => ({ ...prev, [field]: null }));
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="flex gap-2 p-1 glass rounded-xl">
        {['expense', 'income'].map(t => (
          <button
            key={t}
            type="button"
            onClick={() => { update('type', t); update('category', ''); }}
            className={`flex-1 py-2 rounded-lg text-sm font-semibold transition-all ${
              form.type === t
                ? t === 'expense' ? 'bg-rose-500 text-white' : 'bg-emerald-500 text-white'
                : 'text-surface-500'
            }`}
          >
            {t.charAt(0).toUpperCase() + t.slice(1)}
          </button>
        ))}
      </div>

      <div>
        <label className="block text-sm font-medium text-surface-700 dark:text-surface-300 mb-1">Amount</label>
        <input
          type="number"
          step="0.01"
          min="0.01"
          value={form.amount}
          onChange={(e) => update('amount', e.target.value)}
          className={`input-field text-2xl font-bold ${errors.amount ? 'border-red-500 focus:ring-red-500/50' : ''}`}
          placeholder="0.00"
        />
        {errors.amount && <p className="text-red-500 text-xs mt-1">{errors.amount}</p>}
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-surface-700 dark:text-surface-300 mb-1">Category</label>
          <select
            value={form.category}
            onChange={(e) => update('category', e.target.value)}
            className={`input-field ${errors.category ? 'border-red-500' : ''}`}
          >
            <option value="">Select category</option>
            {categories.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
          {errors.category && <p className="text-red-500 text-xs mt-1">{errors.category}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-surface-700 dark:text-surface-300 mb-1">Date</label>
          <input
            type="date"
            value={form.date}
            onChange={(e) => update('date', e.target.value)}
            className="input-field"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-surface-700 dark:text-surface-300 mb-1">Description</label>
        <input
          type="text"
          value={form.description}
          onChange={(e) => update('description', e.target.value)}
          className={`input-field ${errors.description ? 'border-red-500' : ''}`}
          placeholder="What was this for?"
          maxLength={200}
        />
        {errors.description && <p className="text-red-500 text-xs mt-1">{errors.description}</p>}
      </div>

      <div>
        <label className="block text-sm font-medium text-surface-700 dark:text-surface-300 mb-1">Payment Method</label>
        <select value={form.paymentMethod} onChange={(e) => update('paymentMethod', e.target.value)} className="input-field">
          {PAYMENT_METHODS.map(m => <option key={m.value} value={m.value}>{m.label}</option>)}
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-surface-700 dark:text-surface-300 mb-1">Notes (optional)</label>
        <textarea
          value={form.notes}
          onChange={(e) => update('notes', e.target.value)}
          className="input-field resize-none"
          rows={2}
          maxLength={500}
          placeholder="Additional notes..."
        />
      </div>

      <label className="flex items-center gap-3 cursor-pointer">
        <input
          type="checkbox"
          checked={form.isRecurring}
          onChange={(e) => update('isRecurring', e.target.checked)}
          className="w-4 h-4 rounded text-primary-500 focus:ring-primary-500"
        />
        <span className="text-sm text-surface-700 dark:text-surface-300">Recurring transaction</span>
      </label>

      {form.isRecurring && (
        <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }}>
          <select
            value={form.recurringInterval || 'monthly'}
            onChange={(e) => update('recurringInterval', e.target.value)}
            className="input-field"
          >
            {RECURRING_OPTIONS.filter(o => o.value).map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
          </select>
        </motion.div>
      )}

      <div className="flex gap-3 pt-2">
        <button type="submit" disabled={loading} className="btn-primary flex-1">
          {loading ? 'Saving...' : initial ? 'Update Transaction' : 'Add Transaction'}
        </button>
        {onCancel && (
          <button type="button" onClick={onCancel} className="btn-secondary">Cancel</button>
        )}
      </div>
    </form>
  );
}
