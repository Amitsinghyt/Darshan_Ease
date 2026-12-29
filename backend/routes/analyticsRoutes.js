const express = require('express');
const { getDashboardStats, getCrowdPrediction } = require('../controllers/analyticsController');
const { protect, admin } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/dashboard', protect, admin, getDashboardStats);
router.get('/crowd/:templeId', getCrowdPrediction);

module.exports = router;
