const mongoose = require('mongoose');

const alumniSchema = new mongoose.Schema({
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    graduationYear: { type: Number, required: true },
    branch: { type: String, required: true },
    currentCompany: { type: String, required: true },
    designation: { type: String, required: true },
    linkedInUrl: { type: String },
    expertise: [{ type: String }], // e.g., Data Science, Backend
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Alumni', alumniSchema);
