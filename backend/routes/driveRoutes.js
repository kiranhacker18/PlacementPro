const express = require('express');
const router = express.Router();
const { createDrive, getDrives, getEligibleStudents } = require('../controllers/driveController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.route('/')
    .post(protect, authorize('TPO'), createDrive)
    .get(protect, getDrives);

router.get('/eligible', protect, authorize('TPO'), getEligibleStudents);

module.exports = router;
