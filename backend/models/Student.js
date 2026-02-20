const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    rollNumber: { type: String, required: true, unique: true },
    branch: { type: String, required: true },
    graduationYear: { type: Number, required: true },
    cgpa: { type: Number, required: true },
    backlogs: { type: Number, default: 0 },
    skills: [{ type: String }],
    projects: [{
        title: String,
        description: String,
        link: String
    }],
    certifications: [{ type: String }],
    resumeUrl: { type: String },
    profilePhotoUrl: { type: String },
    profileCompletion: { type: Number, default: 0 },
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Student', studentSchema);
