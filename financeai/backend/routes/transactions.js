const express = require('express');
const router = express.Router();
const { getTransactions, getTransaction, createTransaction, updateTransaction, deleteTransaction, getCategories } = require('../controllers/transactionController');
const { protect } = require('../middleware/auth');
const { transactionRules, paginationRules, idRule } = require('../middleware/validate');

router.use(protect);

router.route('/')
  .get(paginationRules, getTransactions)
  .post(transactionRules, createTransaction);

router.get('/categories', getCategories);

router.route('/:id')
  .get(idRule, getTransaction)
  .put(idRule, updateTransaction)
  .delete(idRule, deleteTransaction);

module.exports = router;
