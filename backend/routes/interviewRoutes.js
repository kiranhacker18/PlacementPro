const express = require('express');
const router = express.Router();
const { scheduleInterview, getInterviews } = require('../controllers/interviewController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.route('/')
    .post(protect, authorize('TPO'), scheduleInterview)
    .get(protect, getInterviews);

module.exports = router;
