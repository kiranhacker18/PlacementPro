const express = require('express');
const router = express.Router();
const { applyToDrive, getMyApplications, updateApplicationStatus } = require('../controllers/applicationController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.post('/:driveId', protect, authorize('Student'), applyToDrive);
router.get('/my', protect, authorize('Student'), getMyApplications);
router.put('/:id/status', protect, authorize('TPO'), updateApplicationStatus);

module.exports = router;
