const SavingsGoal = require('../models/SavingsGoal');

exports.getGoals = async (req, res, next) => {
  try {
    const goals = await SavingsGoal.find({ user: req.user._id }).sort('-createdAt');
    res.json({ success: true, data: goals });
  } catch (error) {
    next(error);
  }
};

exports.createGoal = async (req, res, next) => {
  try {
    const defaultMilestones = [
      { percentage: 25, label: 'Quarter way there!' },
      { percentage: 50, label: 'Halfway!' },
      { percentage: 75, label: 'Almost there!' },
      { percentage: 100, label: 'Goal reached!' }
    ];

    const goal = await SavingsGoal.create({
      ...req.body,
      user: req.user._id,
      milestones: req.body.milestones || defaultMilestones
    });
    res.status(201).json({ success: true, data: goal });
  } catch (error) {
    next(error);
  }
};

exports.updateGoal = async (req, res, next) => {
  try {
    const goal = await SavingsGoal.findOne({ _id: req.params.id, user: req.user._id });
    if (!goal) {
      return res.status(404).json({ success: false, message: 'Goal not found' });
    }

    const updates = { ...req.body };

    if (updates.currentAmount !== undefined) {
      const progress = (updates.currentAmount / goal.targetAmount) * 100;
      goal.milestones.forEach(m => {
        if (progress >= m.percentage && !m.reached) {
          m.reached = true;
          m.reachedAt = new Date();
        }
      });
      updates.milestones = goal.milestones;

      if (updates.currentAmount >= goal.targetAmount) {
        updates.isCompleted = true;
        updates.completedAt = new Date();
      }
    }

    const updated = await SavingsGoal.findByIdAndUpdate(req.params.id, updates, { new: true, runValidators: true });
    res.json({ success: true, data: updated });
  } catch (error) {
    next(error);
  }
};

exports.addFunds = async (req, res, next) => {
  try {
    const { amount } = req.body;
    if (!amount || amount <= 0) {
      return res.status(400).json({ success: false, message: 'Valid amount required' });
    }

    const goal = await SavingsGoal.findOne({ _id: req.params.id, user: req.user._id });
    if (!goal) {
      return res.status(404).json({ success: false, message: 'Goal not found' });
    }

    goal.currentAmount = Math.min(goal.currentAmount + amount, goal.targetAmount);
    const progress = (goal.currentAmount / goal.targetAmount) * 100;

    const newMilestones = [];
    goal.milestones.forEach(m => {
      if (progress >= m.percentage && !m.reached) {
        m.reached = true;
        m.reachedAt = new Date();
        newMilestones.push(m);
      }
    });

    if (goal.currentAmount >= goal.targetAmount) {
      goal.isCompleted = true;
      goal.completedAt = new Date();
    }

    await goal.save();
    res.json({ success: true, data: goal, newMilestones });
  } catch (error) {
    next(error);
  }
};

exports.deleteGoal = async (req, res, next) => {
  try {
    const goal = await SavingsGoal.findOneAndDelete({ _id: req.params.id, user: req.user._id });
    if (!goal) {
      return res.status(404).json({ success: false, message: 'Goal not found' });
    }
    res.json({ success: true, message: 'Goal deleted' });
  } catch (error) {
    next(error);
  }
};
