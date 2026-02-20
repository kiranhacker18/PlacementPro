const mongoose = require('mongoose');

const driveSchema = new mongoose.Schema({
    tpo: { type: mongoose.Schema.Types.ObjectId, ref: 'TPO', required: true },
    companyName: { type: String, required: true },
    role: { type: String, required: true },
    minCgpa: { type: Number, required: true },
    backlogsAllowed: { type: Number, required: true, default: 0 },
    eligibleBranches: [{ type: String }],
    deadline: { type: Date, required: true },
    description: { type: String },
    package: { type: String },
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Drive', driveSchema);
