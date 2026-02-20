const InterviewSchedule = require('../models/InterviewSchedule');
const Application = require('../models/Application');
const TPO = require('../models/TPO');

// @desc    Schedule an interview
// @route   POST /api/interviews
// @access  Private/TPO
const scheduleInterview = async (req, res) => {
    try {
        const { driveId, applicationId, studentId, startTime, endTime, meetingLink } = req.body;

        const tpo = await TPO.findOne({ user: req.user._id });
        if (!tpo) return res.status(403).json({ message: 'TPO profile not found' });

        // Ensure no overlapping for the student or TPO
        const conflict = await InterviewSchedule.findOne({
            $or: [
                { student: studentId, startTime: { $lt: endTime }, endTime: { $gt: startTime } },
                { tpo: tpo._id, startTime: { $lt: endTime }, endTime: { $gt: startTime } }
            ]
        });

        if (conflict) {
            return res.status(400).json({ message: 'Time slot conflict detected' });
        }

        const interview = await InterviewSchedule.create({
            drive: driveId,
            application: applicationId,
            student: studentId,
            tpo: tpo._id,
            startTime,
            endTime,
            meetingLink
        });

        // Update application status if provided
        if (applicationId) {
            await Application.findByIdAndUpdate(applicationId, { status: 'Interview Scheduled' });
        }

        res.status(201).json(interview);
    } catch (error) {
        res.status(500);
        throw new Error(error.message);
    }
};

// @desc    Get interviews for TPO/Student
// @route   GET /api/interviews
// @access  Private
const getInterviews = async (req, res) => {
    try {
        let interviews;
        if (req.user.role === 'Student') {
            const student = await require('../models/Student').findOne({ user: req.user._id });
            interviews = await InterviewSchedule.find({ student: student._id }).populate('drive tpo');
        } else if (req.user.role === 'TPO') {
            const tpo = await TPO.findOne({ user: req.user._id });
            interviews = await InterviewSchedule.find({ tpo: tpo._id }).populate('drive').populate({ path: 'student', populate: { path: 'user', select: 'name email' } });
        } else {
            interviews = [];
        }

        res.json(interviews);
    } catch (error) {
        res.status(500);
        throw new Error(error.message);
    }
};

module.exports = { scheduleInterview, getInterviews };
