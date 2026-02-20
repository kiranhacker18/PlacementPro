const mongoose = require('mongoose');

const tpoSchema = new mongoose.Schema({
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    employeeId: { type: String, required: true, unique: true },
    department: { type: String },
    designation: { type: String },
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('TPO', tpoSchema);
