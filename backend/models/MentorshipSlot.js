const mongoose = require('mongoose');

const mentorshipSlotSchema = new mongoose.Schema({
    alumni: { type: mongoose.Schema.Types.ObjectId, ref: 'Alumni', required: true },
    student: { type: mongoose.Schema.Types.ObjectId, ref: 'Student' }, // Populated when booked
    startTime: { type: Date, required: true },
    endTime: { type: Date, required: true },
    status: {
        type: String,
        enum: ['Available', 'Booked', 'Completed', 'Cancelled'],
        default: 'Available'
    },
    meetingLink: { type: String },
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('MentorshipSlot', mentorshipSlotSchema);
