const Transaction = require('../models/Transaction');

exports.getOverview = async (req, res, next) => {
  try {
    const now = new Date();
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const startOfLastMonth = new Date(now.getFullYear(), now.getMonth() - 1, 1);
    const endOfLastMonth = new Date(now.getFullYear(), now.getMonth(), 0);

    const [currentMonth, lastMonth, allTime] = await Promise.all([
      Transaction.aggregate([
        { $match: { user: req.user._id, date: { $gte: startOfMonth } } },
        { $group: { _id: '$type', total: { $sum: '$amount' }, count: { $sum: 1 } } }
      ]),
      Transaction.aggregate([
        { $match: { user: req.user._id, date: { $gte: startOfLastMonth, $lte: endOfLastMonth } } },
        { $group: { _id: '$type', total: { $sum: '$amount' } } }
      ]),
      Transaction.aggregate([
        { $match: { user: req.user._id } },
        { $group: { _id: '$type', total: { $sum: '$amount' }, count: { $sum: 1 } } }
      ])
    ]);

    const extract = (data, type) => {
      const item = data.find(d => d._id === type);
      return item ? { total: item.total, count: item.count || 0 } : { total: 0, count: 0 };
    };

    const currentIncome = extract(currentMonth, 'income');
    const currentExpense = extract(currentMonth, 'expense');
    const lastIncome = extract(lastMonth, 'income');
    const lastExpense = extract(lastMonth, 'expense');
    const totalIncome = extract(allTime, 'income');
    const totalExpense = extract(allTime, 'expense');

    const balance = totalIncome.total - totalExpense.total;
    const savingsRate = currentIncome.total > 0
      ? ((currentIncome.total - currentExpense.total) / currentIncome.total * 100).toFixed(1)
      : 0;

    const incomeChange = lastIncome.total > 0
      ? ((currentIncome.total - lastIncome.total) / lastIncome.total * 100).toFixed(1)
      : 0;
    const expenseChange = lastExpense.total > 0
      ? ((currentExpense.total - lastExpense.total) / lastExpense.total * 100).toFixed(1)
      : 0;

    res.json({
      success: true,
      data: {
        balance,
        currentMonth: { income: currentIncome.total, expense: currentExpense.total, transactions: currentIncome.count + currentExpense.count },
        lastMonth: { income: lastIncome.total, expense: lastExpense.total },
        changes: { income: parseFloat(incomeChange), expense: parseFloat(expenseChange) },
        savingsRate: parseFloat(savingsRate),
        totalTransactions: totalIncome.count + totalExpense.count
      }
    });
  } catch (error) {
    next(error);
  }
};

exports.getMonthlyTrends = async (req, res, next) => {
  try {
    const months = parseInt(req.query.months) || 12;
    const now = new Date();
    const startDate = new Date(now.getFullYear(), now.getMonth() - months + 1, 1);

    const trends = await Transaction.aggregate([
      { $match: { user: req.user._id, date: { $gte: startDate } } },
      {
        $group: {
          _id: { year: { $year: '$date' }, month: { $month: '$date' }, type: '$type' },
          total: { $sum: '$amount' },
          count: { $sum: 1 }
        }
      },
      { $sort: { '_id.year': 1, '_id.month': 1 } }
    ]);

    const monthlyData = [];
    for (let i = 0; i < months; i++) {
      const d = new Date(now.getFullYear(), now.getMonth() - months + 1 + i, 1);
      const year = d.getFullYear();
      const month = d.getMonth() + 1;
      const income = trends.find(t => t._id.year === year && t._id.month === month && t._id.type === 'income');
      const expense = trends.find(t => t._id.year === year && t._id.month === month && t._id.type === 'expense');

      monthlyData.push({
        month: d.toLocaleDateString('en-US', { month: 'short', year: '2-digit' }),
        income: income ? income.total : 0,
        expense: expense ? expense.total : 0,
        savings: (income ? income.total : 0) - (expense ? expense.total : 0)
      });
    }

    res.json({ success: true, data: monthlyData });
  } catch (error) {
    next(error);
  }
};

exports.getCategoryBreakdown = async (req, res, next) => {
  try {
    const { type = 'expense', period = 'month' } = req.query;
    const now = new Date();
    let startDate;

    if (period === 'week') startDate = new Date(now.setDate(now.getDate() - 7));
    else if (period === 'month') startDate = new Date(now.getFullYear(), now.getMonth(), 1);
    else if (period === 'year') startDate = new Date(now.getFullYear(), 0, 1);
    else startDate = new Date(0);

    const breakdown = await Transaction.aggregate([
      { $match: { user: req.user._id, type, date: { $gte: startDate } } },
      { $group: { _id: '$category', total: { $sum: '$amount' }, count: { $sum: 1 } } },
      { $sort: { total: -1 } }
    ]);

    const grandTotal = breakdown.reduce((sum, b) => sum + b.total, 0);
    const data = breakdown.map(b => ({
      category: b._id,
      amount: b.total,
      count: b.count,
      percentage: grandTotal > 0 ? parseFloat((b.total / grandTotal * 100).toFixed(1)) : 0
    }));

    res.json({ success: true, data });
  } catch (error) {
    next(error);
  }
};

exports.getDailySpending = async (req, res, next) => {
  try {
    const days = parseInt(req.query.days) || 30;
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - days);
    startDate.setHours(0, 0, 0, 0);

    const daily = await Transaction.aggregate([
      { $match: { user: req.user._id, type: 'expense', date: { $gte: startDate } } },
      {
        $group: {
          _id: { $dateToString: { format: '%Y-%m-%d', date: '$date' } },
          total: { $sum: '$amount' },
          count: { $sum: 1 }
        }
      },
      { $sort: { _id: 1 } }
    ]);

    const data = [];
    for (let i = 0; i < days; i++) {
      const d = new Date();
      d.setDate(d.getDate() - days + 1 + i);
      const dateStr = d.toISOString().split('T')[0];
      const found = daily.find(item => item._id === dateStr);
      data.push({
        date: dateStr,
        amount: found ? found.total : 0,
        count: found ? found.count : 0
      });
    }

    res.json({ success: true, data });
  } catch (error) {
    next(error);
  }
};

exports.getCalendarData = async (req, res, next) => {
  try {
    const { year, month } = req.query;
    const y = parseInt(year) || new Date().getFullYear();
    const m = parseInt(month) || new Date().getMonth() + 1;
    const startDate = new Date(y, m - 1, 1);
    const endDate = new Date(y, m, 0, 23, 59, 59);

    const transactions = await Transaction.find({
      user: req.user._id,
      date: { $gte: startDate, $lte: endDate }
    }).sort('date');

    const calendarData = {};
    transactions.forEach(t => {
      const day = t.date.getDate();
      if (!calendarData[day]) calendarData[day] = { income: 0, expense: 0, transactions: [] };
      calendarData[day][t.type] += t.amount;
      calendarData[day].transactions.push({
        id: t._id,
        type: t.type,
        amount: t.amount,
        category: t.category,
        description: t.description
      });
    });

    res.json({ success: true, data: calendarData, month: m, year: y });
  } catch (error) {
    next(error);
  }
};
