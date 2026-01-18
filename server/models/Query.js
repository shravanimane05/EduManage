const mongoose = require('mongoose');

const QuerySchema = new mongoose.Schema({
    studentId: { type: String, required: true }, // References Student PRN
    studentName: { type: String, required: true },
    title: { type: String, required: true },
    descriptor: { type: String, required: true },
    type: { type: String, enum: ['Academic', 'Administrative', 'Technical', 'Other'], default: 'Academic' },
    module: { type: String }, // e.g., Data Structures, Physics
    status: { type: String, enum: ['Pending', 'In Progress', 'Solved'], default: 'Pending' },
    reply: { type: String, default: '' },
    date: { type: String, default: new Date().toISOString().split('T')[0] }
}, { timestamps: true });

module.exports = mongoose.model('Query', QuerySchema);