export const mockOverview = {
  balance: 24580.50,
  currentMonth: { income: 8500, expense: 4320, transactions: 47 },
  lastMonth: { income: 7800, expense: 4100 },
  changes: { income: 8.9, expense: 5.4 },
  savingsRate: 49.2,
  totalTransactions: 342
};

export const mockTrends = [
  { month: 'Jun 25', income: 7200, expense: 3800, savings: 3400 },
  { month: 'Jul 25', income: 7500, expense: 4100, savings: 3400 },
  { month: 'Aug 25', income: 7800, expense: 3900, savings: 3900 },
  { month: 'Sep 25', income: 8000, expense: 4200, savings: 3800 },
  { month: 'Oct 25', income: 7600, expense: 4500, savings: 3100 },
  { month: 'Nov 25', income: 8200, expense: 3700, savings: 4500 },
  { month: 'Dec 25', income: 9500, expense: 5200, savings: 4300 },
  { month: 'Jan 26', income: 7800, expense: 4100, savings: 3700 },
  { month: 'Feb 26', income: 8100, expense: 3900, savings: 4200 },
  { month: 'Mar 26', income: 8300, expense: 4000, savings: 4300 },
  { month: 'Apr 26', income: 7900, expense: 4400, savings: 3500 },
  { month: 'May 26', income: 8500, expense: 4320, savings: 4180 }
];

export const mockCategoryBreakdown = [
  { category: 'Housing', amount: 1500, count: 1, percentage: 34.7 },
  { category: 'Food', amount: 850, count: 23, percentage: 19.7 },
  { category: 'Transportation', amount: 420, count: 12, percentage: 9.7 },
  { category: 'Entertainment', amount: 380, count: 8, percentage: 8.8 },
  { category: 'Shopping', amount: 350, count: 5, percentage: 8.1 },
  { category: 'Utilities', amount: 320, count: 4, percentage: 7.4 },
  { category: 'Healthcare', amount: 280, count: 3, percentage: 6.5 },
  { category: 'Subscriptions', amount: 220, count: 6, percentage: 5.1 }
];

export const mockTransactions = [
  { _id: '1', type: 'expense', amount: 42.50, category: 'Food', description: 'Grocery Store', date: new Date().toISOString(), paymentMethod: 'credit_card' },
  { _id: '2', type: 'income', amount: 4250, category: 'Salary', description: 'Bi-weekly Salary', date: new Date(Date.now() - 86400000).toISOString(), paymentMethod: 'bank_transfer' },
  { _id: '3', type: 'expense', amount: 15.99, category: 'Subscriptions', description: 'Netflix', date: new Date(Date.now() - 86400000 * 2).toISOString(), paymentMethod: 'credit_card', isRecurring: true },
  { _id: '4', type: 'expense', amount: 65.00, category: 'Transportation', description: 'Gas Station', date: new Date(Date.now() - 86400000 * 3).toISOString(), paymentMethod: 'debit_card' },
  { _id: '5', type: 'expense', amount: 128.00, category: 'Shopping', description: 'Amazon Order', date: new Date(Date.now() - 86400000 * 4).toISOString(), paymentMethod: 'credit_card' },
  { _id: '6', type: 'income', amount: 500, category: 'Freelance', description: 'Client Project', date: new Date(Date.now() - 86400000 * 5).toISOString(), paymentMethod: 'paypal' },
  { _id: '7', type: 'expense', amount: 89.99, category: 'Entertainment', description: 'Concert Tickets', date: new Date(Date.now() - 86400000 * 6).toISOString(), paymentMethod: 'credit_card' },
  { _id: '8', type: 'expense', amount: 1500, category: 'Housing', description: 'Monthly Rent', date: new Date(Date.now() - 86400000 * 7).toISOString(), paymentMethod: 'bank_transfer', isRecurring: true }
];

export const mockBudgets = [
  { _id: '1', category: 'Food', limit: 600, spent: 480, period: 'monthly', color: '#f59e0b', alertThreshold: 80 },
  { _id: '2', category: 'Transportation', limit: 300, spent: 210, period: 'monthly', color: '#3b82f6', alertThreshold: 80 },
  { _id: '3', category: 'Entertainment', limit: 200, spent: 185, period: 'monthly', color: '#8b5cf6', alertThreshold: 80 },
  { _id: '4', category: 'Shopping', limit: 400, spent: 350, period: 'monthly', color: '#ec4899', alertThreshold: 80 },
  { _id: '5', category: 'Healthcare', limit: 250, spent: 80, period: 'monthly', color: '#10b981', alertThreshold: 80 },
  { _id: '6', category: 'Utilities', limit: 350, spent: 320, period: 'monthly', color: '#6366f1', alertThreshold: 80 }
];

export const mockInsights = [
  { type: 'warning', icon: 'trending-up', title: 'Spending Increase Detected', message: 'Your spending is up 15% compared to last month. Consider reviewing your entertainment expenses.', priority: 'high' },
  { type: 'danger', icon: 'alert-circle', title: 'Entertainment Budget Critical', message: "You've used 92% of your Entertainment budget ($185/$200). Only $15 remaining.", priority: 'high' },
  { type: 'success', icon: 'trending-down', title: 'Great Savings Rate!', message: 'Your savings rate of 49% is well above the recommended 20%. Keep it up!', priority: 'medium' },
  { type: 'info', icon: 'pie-chart', title: 'Top Spending Category', message: 'Housing is your biggest expense at $1,500 across 1 transaction this month.', priority: 'low' },
  { type: 'warning', icon: 'zap', title: 'Unusual Transaction', message: '$128.00 for "Amazon Order" is 3x higher than your average shopping transaction.', priority: 'medium' },
  { type: 'info', icon: 'target', title: 'Monthly Projection', message: "At this pace, you'll spend ~$5,180 this month. Last month total: $4,100.", priority: 'medium' }
];

export const mockSavingsGoals = [
  { _id: '1', name: 'Emergency Fund', targetAmount: 10000, currentAmount: 6500, icon: 'shield', color: '#10b981', isCompleted: false, deadline: null, milestones: [{ percentage: 25, label: '$2,500 saved!', reached: true }, { percentage: 50, label: 'Halfway!', reached: true }, { percentage: 75, label: 'Almost there!', reached: false }, { percentage: 100, label: 'Goal reached!', reached: false }] },
  { _id: '2', name: 'Vacation Fund', targetAmount: 5000, currentAmount: 2200, icon: 'plane', color: '#3b82f6', isCompleted: false, deadline: '2026-12-01', milestones: [{ percentage: 25, label: 'Trip planning!', reached: true }, { percentage: 50, label: 'Halfway!', reached: false }, { percentage: 75, label: 'Almost booked!', reached: false }, { percentage: 100, label: 'Bon voyage!', reached: false }] },
  { _id: '3', name: 'New Laptop', targetAmount: 2500, currentAmount: 2500, icon: 'laptop', color: '#8b5cf6', isCompleted: true, completedAt: '2026-03-15', milestones: [{ percentage: 25, label: 'Research phase', reached: true }, { percentage: 50, label: 'Halfway!', reached: true }, { percentage: 75, label: 'Almost there!', reached: true }, { percentage: 100, label: 'Time to buy!', reached: true }] }
];

export const mockDailySpending = Array.from({ length: 30 }, (_, i) => {
  const d = new Date();
  d.setDate(d.getDate() - 29 + i);
  return {
    date: d.toISOString().split('T')[0],
    amount: Math.floor(Math.random() * 200) + 20,
    count: Math.floor(Math.random() * 5) + 1
  };
});
