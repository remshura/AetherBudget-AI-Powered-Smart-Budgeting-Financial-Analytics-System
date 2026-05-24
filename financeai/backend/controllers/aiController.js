const Transaction = require('../models/Transaction');
const Budget = require('../models/Budget');

exports.getInsights = async (req, res, next) => {
  try {
    const now = new Date();
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const startOfLastMonth = new Date(now.getFullYear(), now.getMonth() - 1, 1);
    const endOfLastMonth = new Date(now.getFullYear(), now.getMonth(), 0);
    const threeMonthsAgo = new Date(now.getFullYear(), now.getMonth() - 3, 1);

    const [currentExpenses, lastExpenses, recentTransactions, budgets, categoryTrends] = await Promise.all([
      Transaction.aggregate([
        { $match: { user: req.user._id, type: 'expense', date: { $gte: startOfMonth } } },
        { $group: { _id: '$category', total: { $sum: '$amount' }, count: { $sum: 1 } } },
        { $sort: { total: -1 } }
      ]),
      Transaction.aggregate([
        { $match: { user: req.user._id, type: 'expense', date: { $gte: startOfLastMonth, $lte: endOfLastMonth } } },
        { $group: { _id: '$category', total: { $sum: '$amount' } } }
      ]),
      Transaction.find({ user: req.user._id, type: 'expense' }).sort('-date').limit(50),
      Budget.find({ user: req.user._id, isActive: true }),
      Transaction.aggregate([
        { $match: { user: req.user._id, type: 'expense', date: { $gte: threeMonthsAgo } } },
        {
          $group: {
            _id: { month: { $month: '$date' }, category: '$category' },
            total: { $sum: '$amount' }
          }
        }
      ])
    ]);

    const insights = [];

    const totalCurrentExpense = currentExpenses.reduce((s, c) => s + c.total, 0);
    const totalLastExpense = lastExpenses.reduce((s, c) => s + c.total, 0);

    if (totalCurrentExpense > totalLastExpense * 1.2 && totalLastExpense > 0) {
      const pctIncrease = ((totalCurrentExpense - totalLastExpense) / totalLastExpense * 100).toFixed(0);
      insights.push({
        type: 'warning',
        icon: 'trending-up',
        title: 'Spending Increase Detected',
        message: `Your spending is up ${pctIncrease}% compared to last month. Consider reviewing your discretionary expenses.`,
        priority: 'high'
      });
    } else if (totalCurrentExpense < totalLastExpense * 0.8 && totalLastExpense > 0) {
      const pctDecrease = ((totalLastExpense - totalCurrentExpense) / totalLastExpense * 100).toFixed(0);
      insights.push({
        type: 'success',
        icon: 'trending-down',
        title: 'Great Job Saving!',
        message: `You've reduced spending by ${pctDecrease}% this month. Keep it up!`,
        priority: 'medium'
      });
    }

    currentExpenses.forEach(cat => {
      const lastCat = lastExpenses.find(l => l._id === cat._id);
      if (lastCat && cat.total > lastCat.total * 1.5) {
        insights.push({
          type: 'warning',
          icon: 'alert-triangle',
          title: `${cat._id} Spending Spike`,
          message: `${cat._id} spending jumped ${((cat.total - lastCat.total) / lastCat.total * 100).toFixed(0)}% vs last month ($${cat.total.toFixed(0)} vs $${lastCat.total.toFixed(0)}).`,
          priority: 'medium'
        });
      }
    });

    budgets.forEach(budget => {
      const pct = budget.limit > 0 ? (budget.spent / budget.limit) * 100 : 0;
      if (pct >= 90) {
        insights.push({
          type: 'danger',
          icon: 'alert-circle',
          title: `${budget.category} Budget Critical`,
          message: `You've used ${pct.toFixed(0)}% of your ${budget.category} budget ($${budget.spent.toFixed(0)}/$${budget.limit.toFixed(0)}).`,
          priority: 'high'
        });
      } else if (pct >= budget.alertThreshold) {
        insights.push({
          type: 'warning',
          icon: 'alert-triangle',
          title: `${budget.category} Budget Alert`,
          message: `${budget.category} is at ${pct.toFixed(0)}% — $${(budget.limit - budget.spent).toFixed(0)} remaining.`,
          priority: 'medium'
        });
      }
    });

    if (currentExpenses.length > 0) {
      const topCategory = currentExpenses[0];
      insights.push({
        type: 'info',
        icon: 'pie-chart',
        title: 'Top Spending Category',
        message: `${topCategory._id} is your biggest expense at $${topCategory.total.toFixed(0)} across ${topCategory.count} transactions.`,
        priority: 'low'
      });
    }

    const amounts = recentTransactions.map(t => t.amount);
    if (amounts.length >= 5) {
      const mean = amounts.reduce((s, a) => s + a, 0) / amounts.length;
      const std = Math.sqrt(amounts.reduce((s, a) => s + Math.pow(a - mean, 2), 0) / amounts.length);
      const outliers = recentTransactions.filter(t => t.amount > mean + 2 * std);

      outliers.slice(0, 2).forEach(t => {
        insights.push({
          type: 'warning',
          icon: 'zap',
          title: 'Unusual Transaction',
          message: `$${t.amount.toFixed(2)} for "${t.description}" is significantly higher than your average spending.`,
          priority: 'medium'
        });
      });
    }

    const daysInMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate();
    const dayOfMonth = now.getDate();
    const projectedExpense = totalCurrentExpense > 0
      ? (totalCurrentExpense / dayOfMonth * daysInMonth).toFixed(0)
      : 0;

    insights.push({
      type: 'info',
      icon: 'target',
      title: 'Monthly Projection',
      message: `At this pace, you'll spend ~$${projectedExpense} this month. Last month total: $${totalLastExpense.toFixed(0)}.`,
      priority: 'medium'
    });

    const dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const daySpending = {};
    recentTransactions.forEach(t => {
      const day = dayNames[t.date.getDay()];
      daySpending[day] = (daySpending[day] || 0) + t.amount;
    });
    const topDay = Object.entries(daySpending).sort((a, b) => b[1] - a[1])[0];
    if (topDay) {
      insights.push({
        type: 'info',
        icon: 'calendar',
        title: 'Spending Pattern',
        message: `You tend to spend the most on ${topDay[0]}s. Planning ahead can help manage this.`,
        priority: 'low'
      });
    }

    insights.sort((a, b) => {
      const p = { high: 0, medium: 1, low: 2 };
      return (p[a.priority] || 2) - (p[b.priority] || 2);
    });

    res.json({ success: true, data: insights.slice(0, 8) });
  } catch (error) {
    next(error);
  }
};

exports.parseReceipt = async (req, res, next) => {
  try {
    const mockParsed = {
      merchant: 'Whole Foods Market',
      date: new Date().toISOString(),
      items: [
        { name: 'Organic Bananas', amount: 2.99 },
        { name: 'Almond Milk', amount: 4.49 },
        { name: 'Sourdough Bread', amount: 5.99 },
        { name: 'Avocados (3)', amount: 4.50 },
        { name: 'Free Range Eggs', amount: 6.99 }
      ],
      subtotal: 24.96,
      tax: 1.87,
      total: 26.83,
      category: 'Groceries',
      paymentMethod: 'credit_card',
      confidence: 0.94
    };

    res.json({ success: true, data: mockParsed });
  } catch (error) {
    next(error);
  }
};
