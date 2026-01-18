const mongoose = require('mongoose');

const StudentSchema = new mongoose.Schema({
    prn: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    cgpa: { type: Number, default: 0 },
    attendance: { type: Number, default: 0 },
    riskScore: { type: Number, default: 0 }, // Low: <40, Medium: 40-70, High: >70
    backlogs: { type: Number, default: 0 },
    semester: { type: Number, default: 1 },
    division: { type: String, default: 'A' }
}, { timestamps: true });

module.exports = mongoose.model('Student', StudentSchema);