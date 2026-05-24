const express = require('express');
const router = express.Router();
const { getBudgets, createBudget, updateBudget, deleteBudget } = require('../controllers/budgetController');
const { protect } = require('../middleware/auth');
const { budgetRules, idRule } = require('../middleware/validate');

router.use(protect);

router.route('/')
  .get(getBudgets)
  .post(budgetRules, createBudget);

router.route('/:id')
  .put(idRule, updateBudget)
  .delete(idRule, deleteBudget);

module.exports = router;
