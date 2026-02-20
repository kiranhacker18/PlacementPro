const mongoose = require('mongoose');

const jobReferralSchema = new mongoose.Schema({
    alumni: { type: mongoose.Schema.Types.ObjectId, ref: 'Alumni', required: true },
    company: { type: String, required: true },
    role: { type: String, required: true },
    description: { type: String, required: true },
    deadline: { type: Date, required: true },
    link: { type: String },
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('JobReferral', jobReferralSchema);
