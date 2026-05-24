const mongoose = require('mongoose');

const budgetSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    index: true
  },
  category: {
    type: String,
    required: [true, 'Category is required'],
    trim: true
  },
  limit: {
    type: Number,
    required: [true, 'Budget limit is required'],
    min: [1, 'Limit must be at least 1'],
    max: [999999999, 'Limit too large']
  },
  spent: {
    type: Number,
    default: 0,
    min: 0
  },
  period: {
    type: String,
    enum: ['weekly', 'monthly', 'yearly'],
    default: 'monthly'
  },
  alertThreshold: {
    type: Number,
    default: 80,
    min: 10,
    max: 100
  },
  color: {
    type: String,
    default: '#6366f1'
  },
  icon: {
    type: String,
    default: 'wallet'
  },
  isActive: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

budgetSchema.index({ user: 1, category: 1 }, { unique: true });

budgetSchema.virtual('percentage').get(function() {
  return this.limit > 0 ? Math.min((this.spent / this.limit) * 100, 100) : 0;
});

budgetSchema.virtual('remaining').get(function() {
  return Math.max(this.limit - this.spent, 0);
});

budgetSchema.set('toJSON', { virtuals: true });

module.exports = mongoose.model('Budget', budgetSchema);
