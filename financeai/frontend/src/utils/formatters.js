const symbols = {
  USD: '$', EUR: '€', GBP: '£', JPY: '¥', CAD: 'C$',
  AUD: 'A$', INR: '₹', CNY: '¥', BRL: 'R$', MXN: 'MX$'
};

export const formatCurrency = (amount, currency = 'USD') => {
  const sym = symbols[currency] || '$';
  const abs = Math.abs(amount);
  const formatted = abs >= 1000000
    ? `${(abs / 1000000).toFixed(2)}M`
    : abs >= 1000
      ? `${(abs / 1000).toFixed(1)}K`
      : abs.toFixed(2);
  return `${amount < 0 ? '-' : ''}${sym}${formatted}`;
};

export const formatFullCurrency = (amount, currency = 'USD') => {
  const sym = symbols[currency] || '$';
  return `${amount < 0 ? '-' : ''}${sym}${Math.abs(amount).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
};

export const formatDate = (date) => {
  return new Date(date).toLocaleDateString('en-US', {
    month: 'short', day: 'numeric', year: 'numeric'
  });
};

export const formatRelativeDate = (date) => {
  const now = new Date();
  const d = new Date(date);
  const diffMs = now - d;
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

  if (diffDays === 0) return 'Today';
  if (diffDays === 1) return 'Yesterday';
  if (diffDays < 7) return `${diffDays} days ago`;
  if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`;
  return formatDate(date);
};

export const formatPercent = (value) => {
  return `${value >= 0 ? '+' : ''}${Number(value).toFixed(1)}%`;
};

export const categoryColors = {
  Housing: '#6366f1',
  Food: '#f59e0b',
  Transportation: '#3b82f6',
  Entertainment: '#8b5cf6',
  Shopping: '#ec4899',
  Healthcare: '#10b981',
  Education: '#06b6d4',
  Utilities: '#f97316',
  Insurance: '#14b8a6',
  Subscriptions: '#a855f7',
  Travel: '#0ea5e9',
  'Personal Care': '#f43f5e',
  Salary: '#22c55e',
  Freelance: '#84cc16',
  Investments: '#eab308',
  'Rental Income': '#10b981',
  'Side Hustle': '#a3e635',
  Gifts: '#e879f9'
};

export const getCategoryColor = (category) => categoryColors[category] || '#6b7280';

export const paymentMethodLabels = {
  cash: 'Cash',
  credit_card: 'Credit Card',
  debit_card: 'Debit Card',
  bank_transfer: 'Bank Transfer',
  paypal: 'PayPal',
  crypto: 'Crypto',
  other: 'Other'
};
