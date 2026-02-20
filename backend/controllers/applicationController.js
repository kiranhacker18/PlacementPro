const Application = require('../models/Application');
const Drive = require('../models/Drive');
const Student = require('../models/Student');

// @desc    Apply to a drive
// @route   POST /api/applications/:driveId
// @access  Private/Student
const applyToDrive = async (req, res) => {
    try {
        const student = await Student.findOne({ user: req.user._id });
        if (!student) return res.status(403).json({ message: 'Student profile not found' });

        const drive = await Drive.findById(req.params.driveId);
        if (!drive) return res.status(404).json({ message: 'Drive not found' });

        // Check if already applied
        const existingApp = await Application.findOne({ student: student._id, drive: drive._id });
        if (existingApp) return res.status(400).json({ message: 'Already applied' });

        const application = await Application.create({
            student: student._id,
            drive: drive._id,
            status: 'Applied'
        });

        res.status(201).json(application);
    } catch (error) {
        res.status(500);
        throw new Error(error.message);
    }
};

// @desc    Get student's applications
// @route   GET /api/applications/my
// @access  Private/Student
const getMyApplications = async (req, res) => {
    try {
        const student = await Student.findOne({ user: req.user._id });
        const applications = await Application.find({ student: student._id }).populate('drive');
        res.json(applications);
    } catch (error) {
        res.status(500);
        throw new Error(error.message);
    }
};

// @desc    Update application status
// @route   PUT /api/applications/:id/status
// @access  Private/TPO
const updateApplicationStatus = async (req, res) => {
    try {
        const { status } = req.body;
        const application = await Application.findById(req.params.id);

        if (!application) return res.status(404).json({ message: 'Application not found' });

        application.status = status;
        application.updatedAt = Date.now();
        await application.save();

        res.json(application);
    } catch (error) {
        res.status(500);
        throw new Error(error.message);
    }
};

module.exports = { applyToDrive, getMyApplications, updateApplicationStatus };
