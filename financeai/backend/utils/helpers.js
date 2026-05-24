const currencySymbols = {
  USD: '$', EUR: '€', GBP: '£', JPY: '¥', CAD: 'C$',
  AUD: 'A$', INR: '₹', CNY: '¥', BRL: 'R$', MXN: 'MX$'
};

const exchangeRates = {
  USD: 1, EUR: 0.92, GBP: 0.79, JPY: 149.50, CAD: 1.36,
  AUD: 1.53, INR: 83.12, CNY: 7.24, BRL: 4.97, MXN: 17.15
};

exports.convertCurrency = (amount, from, to) => {
  if (from === to) return amount;
  const inUSD = amount / (exchangeRates[from] || 1);
  return parseFloat((inUSD * (exchangeRates[to] || 1)).toFixed(2));
};

exports.getCurrencySymbol = (code) => currencySymbols[code] || code;

exports.formatCurrency = (amount, currency = 'USD') => {
  return `${currencySymbols[currency] || ''}${amount.toFixed(2)}`;
};
