const express = require('express');
const router = express.Router();
const { getGoals, createGoal, updateGoal, addFunds, deleteGoal } = require('../controllers/savingsGoalController');
const { protect } = require('../middleware/auth');
const { savingsGoalRules, idRule } = require('../middleware/validate');

router.use(protect);

router.route('/')
  .get(getGoals)
  .post(savingsGoalRules, createGoal);

router.route('/:id')
  .put(idRule, updateGoal)
  .delete(idRule, deleteGoal);

router.post('/:id/fund', idRule, addFunds);

module.exports = router;
