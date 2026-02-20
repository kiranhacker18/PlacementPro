const Drive = require('../models/Drive');
const Student = require('../models/Student');

// @desc    Create a new placement drive
// @route   POST /api/drives
// @access  Private/TPO
const createDrive = async (req, res) => {
    try {
        const { companyName, role, minCgpa, backlogsAllowed, eligibleBranches, deadline, description, package } = req.body;

        // We assume the user creates it is TPO. Need to get TPO profile ID.
        const tpo = await require('../models/TPO').findOne({ user: req.user._id });
        if (!tpo) return res.status(403).json({ message: 'TPO profile not found' });

        const drive = await Drive.create({
            tpo: tpo._id,
            companyName,
            role,
            minCgpa,
            backlogsAllowed,
            eligibleBranches,
            deadline,
            description,
            package
        });

        res.status(201).json(drive);
    } catch (error) {
        res.status(500);
        throw new Error(error.message);
    }
};

// @desc    Get all drives (Filter by eligibility for students)
// @route   GET /api/drives
// @access  Private
const getDrives = async (req, res) => {
    try {
        let drives;
        if (req.user.role === 'Student') {
            const student = await Student.findOne({ user: req.user._id });
            // Logic to get eligible drives
            drives = await Drive.find({
                minCgpa: { $lte: student.cgpa },
                backlogsAllowed: { $gte: student.backlogs },
                eligibleBranches: { $in: [student.branch] },
                deadline: { $gte: new Date() }
            });
        } else {
            drives = await Drive.find({}).sort({ createdAt: -1 });
        }

        res.json(drives);
    } catch (error) {
        res.status(500);
        throw new Error(error.message);
    }
};

// @desc    Get drive eligible students preview
// @route   GET /api/drives/eligible
// @access  Private/TPO
const getEligibleStudents = async (req, res) => {
    try {
        const { minCgpa, backlogsAllowed, eligibleBranches } = req.query;

        const students = await Student.find({
            cgpa: { $gte: Number(minCgpa) || 0 },
            backlogs: { $lte: Number(backlogsAllowed) || 10 },
            branch: { $in: eligibleBranches ? eligibleBranches.split(',') : [/./] }
        }).populate('user', 'name email');

        res.json({ count: students.length, students });
    } catch (error) {
        res.status(500);
        throw new Error(error.message);
    }
};

module.exports = { createDrive, getDrives, getEligibleStudents };
