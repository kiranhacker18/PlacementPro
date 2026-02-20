const Student = require('../models/Student');
const asyncHandler = require('express-async-handler');

// @desc    Get all students
// @route   GET /api/students
// @access  Private/TPO
exports.getStudents = asyncHandler(async (req, res) => {
    const students = await Student.find().populate('user', 'name email').sort('-createdAt');
    res.status(200).json(students);
});
