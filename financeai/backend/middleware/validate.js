const { body, query, param, validationResult } = require('express-validator');

const handleValidation = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: errors.array().map(e => ({ field: e.path, message: e.msg }))
    });
  }
  next();
};

const registerRules = [
  body('name').trim().isLength({ min: 2, max: 50 }).withMessage('Name must be 2-50 characters'),
  body('email').isEmail().normalizeEmail().withMessage('Valid email required'),
  body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
  handleValidation
];

const loginRules = [
  body('email').isEmail().normalizeEmail().withMessage('Valid email required'),
  body('password').notEmpty().withMessage('Password is required'),
  handleValidation
];

const transactionRules = [
  body('type').isIn(['income', 'expense']).withMessage('Type must be income or expense'),
  body('amount').isFloat({ min: 0.01, max: 999999999 }).withMessage('Valid amount required'),
  body('category').trim().notEmpty().withMessage('Category is required'),
  body('description').trim().isLength({ min: 1, max: 200 }).withMessage('Description required (max 200 chars)'),
  body('notes').optional().trim().isLength({ max: 500 }),
  body('paymentMethod').optional().isIn(['cash', 'credit_card', 'debit_card', 'bank_transfer', 'paypal', 'crypto', 'other']),
  body('date').optional().isISO8601().withMessage('Valid date required'),
  handleValidation
];

const budgetRules = [
  body('category').trim().notEmpty().withMessage('Category is required'),
  body('limit').isFloat({ min: 1 }).withMessage('Limit must be at least 1'),
  body('period').optional().isIn(['weekly', 'monthly', 'yearly']),
  body('alertThreshold').optional().isFloat({ min: 10, max: 100 }),
  handleValidation
];

const savingsGoalRules = [
  body('name').trim().isLength({ min: 1, max: 100 }).withMessage('Name required (max 100 chars)'),
  body('targetAmount').isFloat({ min: 1 }).withMessage('Target must be at least 1'),
  body('deadline').optional({ nullable: true }).isISO8601(),
  handleValidation
];

const paginationRules = [
  query('page').optional().isInt({ min: 1 }).toInt(),
  query('limit').optional().isInt({ min: 1, max: 100 }).toInt(),
  handleValidation
];

const idRule = [
  param('id').isMongoId().withMessage('Invalid ID'),
  handleValidation
];

module.exports = {
  registerRules,
  loginRules,
  transactionRules,
  budgetRules,
  savingsGoalRules,
  paginationRules,
  idRule
};
