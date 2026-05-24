const Budget = require('../models/Budget');
const Transaction = require('../models/Transaction');

exports.getBudgets = async (req, res, next) => {
  try {
    const budgets = await Budget.find({ user: req.user._id }).sort('category');

    const now = new Date();
    const budgetsWithSpent = await Promise.all(budgets.map(async (budget) => {
      let startDate;
      if (budget.period === 'weekly') {
        startDate = new Date(now);
        startDate.setDate(now.getDate() - now.getDay());
      } else if (budget.period === 'monthly') {
        startDate = new Date(now.getFullYear(), now.getMonth(), 1);
      } else {
        startDate = new Date(now.getFullYear(), 0, 1);
      }
      startDate.setHours(0, 0, 0, 0);

      const result = await Transaction.aggregate([
        { $match: { user: req.user._id, type: 'expense', category: budget.category, date: { $gte: startDate } } },
        { $group: { _id: null, total: { $sum: '$amount' } } }
      ]);

      const spent = result.length > 0 ? result[0].total : 0;
      await Budget.findByIdAndUpdate(budget._id, { spent });

      return { ...budget.toJSON(), spent };
    }));

    res.json({ success: true, data: budgetsWithSpent });
  } catch (error) {
    next(error);
  }
};

exports.createBudget = async (req, res, next) => {
  try {
    const existing = await Budget.findOne({ user: req.user._id, category: req.body.category });
    if (existing) {
      return res.status(400).json({ success: false, message: 'Budget for this category already exists' });
    }

    const budget = await Budget.create({ ...req.body, user: req.user._id });
    res.status(201).json({ success: true, data: budget });
  } catch (error) {
    next(error);
  }
};

exports.updateBudget = async (req, res, next) => {
  try {
    const budget = await Budget.findOneAndUpdate(
      { _id: req.params.id, user: req.user._id },
      req.body,
      { new: true, runValidators: true }
    );
    if (!budget) {
      return res.status(404).json({ success: false, message: 'Budget not found' });
    }
    res.json({ success: true, data: budget });
  } catch (error) {
    next(error);
  }
};

exports.deleteBudget = async (req, res, next) => {
  try {
    const budget = await Budget.findOneAndDelete({ _id: req.params.id, user: req.user._id });
    if (!budget) {
      return res.status(404).json({ success: false, message: 'Budget not found' });
    }
    res.json({ success: true, message: 'Budget deleted' });
  } catch (error) {
    next(error);
  }
};
