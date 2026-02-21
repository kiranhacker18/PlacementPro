const JobReferral = require('../models/JobReferral');
const MentorshipSlot = require('../models/MentorshipSlot');
const Alumni = require('../models/Alumni');
const Student = require('../models/Student');
const ReferralRequest = require('../models/ReferralRequest');

// @desc    Post a job referral
// @route   POST /api/alumni/referrals
// @access  Private/Alumni
const postReferral = async (req, res) => {
    try {
        const { company, role, description, deadline, link } = req.body;
        const alumni = await Alumni.findOne({ user: req.user._id });
        if (!alumni) return res.status(403).json({ message: 'Alumni profile not found' });

        const referral = await JobReferral.create({
            alumni: alumni._id,
            company, role, description, deadline, link
        });

        res.status(201).json(referral);
    } catch (error) {
        res.status(500);
        throw new Error(error.message);
    }
};

// @desc    Get all job referrals
// @route   GET /api/alumni/referrals
// @access  Private
const getReferrals = async (req, res) => {
    try {
        const referrals = await JobReferral.find({ deadline: { $gte: new Date() } }).populate({ path: 'alumni', populate: { path: 'user', select: 'name' } });
        res.json(referrals);
    } catch (error) {
        res.status(500);
        throw new Error(error.message);
    }
};

// @desc    Student requests a referral
// @route   POST /api/alumni/referrals/:id/request
// @access  Private/Student
const requestReferral = async (req, res) => {
    try {
        const { message } = req.body;
        const student = await Student.findOne({ user: req.user._id });
        if (!student) return res.status(403).json({ message: 'Student profile not found' });

        const jobReferral = await JobReferral.findById(req.params.id);
        if (!jobReferral) return res.status(404).json({ message: 'Job referral not found' });

        // Check if request already exists
        const existing = await ReferralRequest.findOne({ jobReferral: jobReferral._id, student: student._id });
        if (existing) return res.status(400).json({ message: 'Referral already requested' });

        const request = await ReferralRequest.create({
            jobReferral: jobReferral._id,
            student: student._id,
            alumni: jobReferral.alumni,
            message
        });

        res.status(201).json(request);
    } catch (error) {
        res.status(500);
        throw new Error(error.message);
    }
};

// @desc    Alumni gets their referral requests
// @route   GET /api/alumni/referrals/requests
// @access  Private/Alumni
const getReferralRequests = async (req, res) => {
    try {
        const alumni = await Alumni.findOne({ user: req.user._id });
        if (!alumni) return res.status(403).json({ message: 'Alumni profile not found' });

        const requests = await ReferralRequest.find({ alumni: alumni._id })
            .populate('jobReferral')
            .populate({
                path: 'student',
                populate: { path: 'user', select: 'name email' }
            });

        res.json(requests);
    } catch (error) {
        res.status(500);
        throw new Error(error.message);
    }
};

// @desc    Alumni updates a referral request status
// @route   PUT /api/alumni/referrals/requests/:id
// @access  Private/Alumni
const updateReferralRequest = async (req, res) => {
    try {
        const { status } = req.body;
        const alumni = await Alumni.findOne({ user: req.user._id });
        if (!alumni) return res.status(403).json({ message: 'Alumni profile not found' });

        const request = await ReferralRequest.findById(req.params.id);
        if (!request) return res.status(404).json({ message: 'Request not found' });

        // Ensure alumni owns this request
        if (request.alumni.toString() !== alumni._id.toString()) {
            return res.status(401).json({ message: 'Not authorized' });
        }

        request.status = status;
        await request.save();

        res.json(request);
    } catch (error) {
        res.status(500);
        throw new Error(error.message);
    }
};

// @desc    Create a mentorship availability slot
// @route   POST /api/alumni/mentorships
// @access  Private/Alumni
const createMentorshipSlot = async (req, res) => {
    try {
        const { startTime, endTime, meetingLink } = req.body;
        const alumni = await Alumni.findOne({ user: req.user._id });
        if (!alumni) return res.status(403).json({ message: 'Alumni profile not found' });

        const slot = await MentorshipSlot.create({
            alumni: alumni._id,
            startTime, endTime, meetingLink
        });

        res.status(201).json(slot);
    } catch (error) {
        res.status(500);
        throw new Error(error.message);
    }
};

// @desc    Get available mentorship slots
// @route   GET /api/alumni/mentorships
// @access  Private
const getMentorshipSlots = async (req, res) => {
    try {
        if (req.user.role === 'Alumni') {
            const alumni = await Alumni.findOne({ user: req.user._id });
            const slots = await MentorshipSlot.find({ alumni: alumni._id })
                .populate({ path: 'student', populate: { path: 'user', select: 'name email' } })
                .sort({ startTime: 1 });
            return res.json(slots);
        } else {
            // Student view
            const slots = await MentorshipSlot.find({ status: 'Available', startTime: { $gte: new Date() } })
                .populate({ path: 'alumni', populate: { path: 'user', select: 'name' } })
                .sort({ startTime: 1 });
            return res.json(slots);
        }
    } catch (error) {
        res.status(500);
        throw new Error(error.message);
    }
};

// @desc    Book a mentorship slot
// @route   PUT /api/alumni/mentorships/:id/book
// @access  Private/Student
const bookMentorshipSlot = async (req, res) => {
    try {
        const student = await Student.findOne({ user: req.user._id }).populate('user');
        if (!student) return res.status(403).json({ message: 'Student profile not found' });

        const slot = await MentorshipSlot.findById(req.params.id).populate({
            path: 'alumni',
            populate: { path: 'user' }
        });
        if (!slot || slot.status !== 'Available') return res.status(400).json({ message: 'Slot not available' });

        slot.student = student._id;
        slot.status = 'Booked';
        await slot.save();

        // Send Email Notification to Alumni
        try {
            const nodemailer = require('nodemailer');
            const transporter = nodemailer.createTransport({
                service: 'gmail', // You can change this to match whatever SMTP providor
                auth: {
                    user: process.env.EMAIL_USER || 'placementprodemo@gmail.com', // Demo purposes
                    pass: process.env.EMAIL_PASS || 'dummypassword'
                }
            });

            const alumniEmail = slot.alumni?.user?.email;
            if (alumniEmail && process.env.EMAIL_USER) {
                await transporter.sendMail({
                    from: '"PlacementPro" <no-reply@placementpro.com>',
                    to: alumniEmail,
                    subject: 'New Mentorship Session Booked!',
                    html: `
                        <h2>You have a new mentorship session booked!</h2>
                        <p><strong>Student:</strong> ${student.user.name}</p>
                        <p><strong>Date & Time:</strong> ${new Date(slot.startTime).toLocaleString()}</p>
                        <p><strong>Meeting Link:</strong> <a href="${slot.meetingLink}">${slot.meetingLink}</a></p>
                        <p>Please log in to your dashboard to review this session.</p>
                    `
                });
                console.log('Email notification sent successfully to', alumniEmail);
            }
        } catch (emailError) {
            console.error("Failed to send email notification", emailError);
            // We don't throw an error here because the actual booking still succeeded
        }

        res.json(slot);
    } catch (error) {
        res.status(500);
        throw new Error(error.message);
    }
};

module.exports = { postReferral, getReferrals, requestReferral, getReferralRequests, updateReferralRequest, createMentorshipSlot, getMentorshipSlots, bookMentorshipSlot };
