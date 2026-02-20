const mongoose = require('mongoose');

const referralRequestSchema = new mongoose.Schema({
    jobReferral: { type: mongoose.Schema.Types.ObjectId, ref: 'JobReferral', required: true },
    student: { type: mongoose.Schema.Types.ObjectId, ref: 'Student', required: true },
    alumni: { type: mongoose.Schema.Types.ObjectId, ref: 'Alumni', required: true },
    status: { type: String, enum: ['Pending', 'Referred', 'Rejected'], default: 'Pending' },
    message: { type: String }, // Optional message from student to alumni
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('ReferralRequest', referralRequestSchema);
