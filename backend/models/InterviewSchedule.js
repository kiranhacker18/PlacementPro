const mongoose = require('mongoose');

const interviewScheduleSchema = new mongoose.Schema({
    drive: { type: mongoose.Schema.Types.ObjectId, ref: 'Drive', required: true },
    application: { type: mongoose.Schema.Types.ObjectId, ref: 'Application', required: false },
    student: { type: mongoose.Schema.Types.ObjectId, ref: 'Student', required: true },
    tpo: { type: mongoose.Schema.Types.ObjectId, ref: 'TPO', required: true }, // The scheduler
    startTime: { type: Date, required: true },
    endTime: { type: Date, required: true },
    status: {
        type: String,
        enum: ['Scheduled', 'Completed', 'Cancelled'],
        default: 'Scheduled'
    },
    meetingLink: { type: String },
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('InterviewSchedule', interviewScheduleSchema);
