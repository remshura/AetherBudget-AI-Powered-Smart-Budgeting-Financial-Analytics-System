const mongoose = require('mongoose');

const milestoneSchema = new mongoose.Schema({
  percentage: {
    type: Number,
    required: true,
    min: 1,
    max: 100
  },
  label: {
    type: String,
    required: true
  },
  reached: {
    type: Boolean,
    default: false
  },
  reachedAt: {
    type: Date,
    default: null
  }
});

const savingsGoalSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    index: true
  },
  name: {
    type: String,
    required: [true, 'Goal name is required'],
    trim: true,
    maxlength: [100, 'Name cannot exceed 100 characters']
  },
  targetAmount: {
    type: Number,
    required: [true, 'Target amount is required'],
    min: [1, 'Target must be at least 1']
  },
  currentAmount: {
    type: Number,
    default: 0,
    min: 0
  },
  deadline: {
    type: Date,
    default: null
  },
  icon: {
    type: String,
    default: 'piggy-bank'
  },
  color: {
    type: String,
    default: '#10b981'
  },
  milestones: [milestoneSchema],
  isCompleted: {
    type: Boolean,
    default: false
  },
  completedAt: {
    type: Date,
    default: null
  }
}, {
  timestamps: true
});

savingsGoalSchema.virtual('progress').get(function() {
  return this.targetAmount > 0 ? Math.min((this.currentAmount / this.targetAmount) * 100, 100) : 0;
});

savingsGoalSchema.virtual('remaining').get(function() {
  return Math.max(this.targetAmount - this.currentAmount, 0);
});

savingsGoalSchema.set('toJSON', { virtuals: true });

module.exports = mongoose.model('SavingsGoal', savingsGoalSchema);
