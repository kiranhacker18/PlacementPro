const User = require('../models/User');
const Student = require('../models/Student');
const TPO = require('../models/TPO');
const Alumni = require('../models/Alumni');
const jwt = require('jsonwebtoken');

const generateToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '30d' });
};

// @desc    Register a generic user and profile
// @route   POST /api/auth/register
// @access  Public
const registerUser = async (req, res) => {
    const { name, email, password, role, ...profileData } = req.body;

    try {
        const userExists = await User.findOne({ email });
        if (userExists) {
            return res.status(400).json({ message: 'User already exists' });
        }

        const user = await User.create({ name, email, password, role });

        // Create the respective profile based on role
        if (role === 'Student') {
            await Student.create({ user: user._id, ...profileData });
        } else if (role === 'TPO') {
            await TPO.create({ user: user._id, ...profileData });
        } else if (role === 'Alumni') {
            await Alumni.create({ user: user._id, ...profileData });
        }

        res.status(201).json({
            _id: user._id,
            name: user.name,
            email: user.email,
            role: user.role,
            token: generateToken(user._id)
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Auth user & get token
// @route   POST /api/auth/login
// @access  Public
const loginUser = async (req, res) => {
    const { email, password } = req.body;

    try {
        const user = await User.findOne({ email });

        if (user && (await user.matchPassword(password))) {
            res.json({
                _id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
                token: generateToken(user._id)
            });
        } else {
            res.status(401).json({ message: 'Invalid email or password' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get user profile (Current authenticated user)
// @route   GET /api/auth/me
// @access  Private
const getMe = async (req, res) => {
    try {
        const user = await User.findById(req.user.id).select('-password');
        let profile = null;

        if (user.role === 'Student') {
            profile = await Student.findOne({ user: user.id });
        } else if (user.role === 'TPO') {
            profile = await TPO.findOne({ user: user.id });
        } else if (user.role === 'Alumni') {
            profile = await Alumni.findOne({ user: user.id });
        }

        res.json({ user, profile });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { registerUser, loginUser, getMe };
