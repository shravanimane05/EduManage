const mongoose = require('mongoose');

const FeedbackSchema = new mongoose.Schema({
    studentPrn: { type: String, required: true },
    teacherName: { type: String, required: true },
    subject: { type: String, required: true },
    comment: { type: String, required: true },
    rating: { type: Number, min: 1, max: 5, required: true },
    sentiment: { type: String, enum: ['Positive', 'Neutral', 'Negative'], default: 'Neutral' },
    date: { type: String, default: new Date().toISOString().split('T')[0] }
}, { timestamps: true });

module.exports = mongoose.model('Feedback', FeedbackSchema);