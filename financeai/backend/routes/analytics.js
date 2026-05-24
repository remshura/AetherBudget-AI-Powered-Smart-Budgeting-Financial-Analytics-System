const express = require('express');
const router = express.Router();
const { getOverview, getMonthlyTrends, getCategoryBreakdown, getDailySpending, getCalendarData } = require('../controllers/analyticsController');
const { protect } = require('../middleware/auth');

router.use(protect);

router.get('/overview', getOverview);
router.get('/trends', getMonthlyTrends);
router.get('/categories', getCategoryBreakdown);
router.get('/daily', getDailySpending);
router.get('/calendar', getCalendarData);

module.exports = router;
