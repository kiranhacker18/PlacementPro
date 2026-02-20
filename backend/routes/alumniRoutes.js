const express = require('express');
const router = express.Router();
const { postReferral, getReferrals, requestReferral, getReferralRequests, updateReferralRequest, createMentorshipSlot, getMentorshipSlots, bookMentorshipSlot } = require('../controllers/alumniController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.route('/referrals')
    .post(protect, authorize('Alumni'), postReferral)
    .get(protect, getReferrals);

router.post('/referrals/:id/request', protect, authorize('Student'), requestReferral);
router.get('/referrals/requests', protect, authorize('Alumni'), getReferralRequests);
router.put('/referrals/requests/:id', protect, authorize('Alumni'), updateReferralRequest);

router.route('/mentorships')
    .post(protect, authorize('Alumni'), createMentorshipSlot)
    .get(protect, getMentorshipSlots);

router.put('/mentorships/:id/book', protect, authorize('Student'), bookMentorshipSlot);

module.exports = router;
