const fs = require('fs');
const csv = require('csv-parser');
const Student = require('../models/Student');

// Handle CSV file upload
exports.uploadStudentData = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ message: 'No file uploaded' });
        }

        const filePath = req.file.path;
        const students = [];

        // Parse CSV file
        fs.createReadStream(filePath)
            .pipe(csv())
            .on('data', (row) => {
                // Map CSV columns to Student schema
                students.push({
                    prn: row.prn || row.PRN,
                    name: row.name || row.Name,
                    cgpa: parseFloat(row.cgpa || row.CGPA || 0),
                    attendance: parseFloat(row.attendance || row.Attendance || 0),
                    backlogs: parseInt(row.backlogs || row.Backlogs || 0),
                    semester: parseInt(row.semester || row.Semester || 1),
                    division: row.division || row.Division || 'A',
                    riskScore: calculateRiskScore(
                        parseFloat(row.cgpa || row.CGPA || 0),
                        parseFloat(row.attendance || row.Attendance || 0)
                    )
                });
            })
            .on('end', async () => {
                try {
                    // Delete existing students (or update based on PRN)
                    // Uncomment the line below if you want to replace all data
                    // await Student.deleteMany({});

                    // Insert or update students
                    for (let student of students) {
                        await Student.findOneAndUpdate(
                            { prn: student.prn },
                            student,
                            { upsert: true, new: true }
                        );
                    }

                    // Clean up file
                    fs.unlinkSync(filePath);

                    res.json({ 
                        success: true,
                        message: `Successfully uploaded ${students.length} students`,
                        count: students.length
                    });
                } catch (error) {
                    fs.unlinkSync(filePath);
                    res.status(500).json({ message: 'Error saving to database: ' + error.message });
                }
            })
            .on('error', (error) => {
                fs.unlinkSync(filePath);
                res.status(400).json({ message: 'Error parsing CSV: ' + error.message });
            });

    } catch (error) {
        if (req.file) fs.unlinkSync(req.file.path);
        res.status(500).json({ message: 'Upload failed: ' + error.message });
    }
};

// Calculate risk score based on CGPA and attendance
const calculateRiskScore = (cgpa, attendance) => {
    // Risk Score Logic: Based on CGPA and Attendance
    // Low Risk (<40): High CGPA and attendance
    // Medium Risk (40-70): Moderate performance
    // High Risk (>70): Low CGPA and/or attendance
    
    let riskScore = 0;
    
    // CGPA contribution (0-50 points)
    if (cgpa >= 8) riskScore += 10;
    else if (cgpa >= 7) riskScore += 20;
    else if (cgpa >= 6) riskScore += 35;
    else if (cgpa >= 5) riskScore += 50;
    else riskScore += 70;
    
    // Attendance contribution (0-50 points)
    if (attendance >= 90) riskScore += 5;
    else if (attendance >= 80) riskScore += 15;
    else if (attendance >= 70) riskScore += 30;
    else if (attendance >= 60) riskScore += 50;
    else riskScore += 70;
    
    return Math.min(100, riskScore);
};

// Get all students
exports.getAllStudents = async (req, res) => {
    try {
        const students = await Student.find().sort({ createdAt: -1 });
        res.json(students);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching students: ' + error.message });
    }
};

// Search students by name or PRN
exports.searchStudents = async (req, res) => {
    try {
        const { query } = req.query;
        
        if (!query) {
            return res.status(400).json({ message: 'Search query required' });
        }

        const students = await Student.find({
            $or: [
                { name: { $regex: query, $options: 'i' } },
                { prn: { $regex: query, $options: 'i' } }
            ]
        });

        res.json(students);
    } catch (error) {
        res.status(500).json({ message: 'Error searching students: ' + error.message });
    }
};

// Get student by PRN
exports.getStudentByPRN = async (req, res) => {
    try {
        const { prn } = req.params;
        const student = await Student.findOne({ prn });
        
        if (!student) {
            return res.status(404).json({ message: 'Student not found' });
        }

        res.json(student);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching student: ' + error.message });
    }
};

// Get high-risk students
exports.getHighRiskStudents = async (req, res) => {
    try {
        const students = await Student.find({ riskScore: { $gt: 70 } }).sort({ riskScore: -1 });
        res.json(students);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching high-risk students: ' + error.message });
    }
};

// Get statistics
exports.getStatistics = async (req, res) => {
    try {
        const totalStudents = await Student.countDocuments();
        const highRiskCount = await Student.countDocuments({ riskScore: { $gt: 70 } });
        const mediumRiskCount = await Student.countDocuments({ riskScore: { $gte: 40, $lte: 70 } });
        const lowRiskCount = await Student.countDocuments({ riskScore: { $lt: 40 } });

        const avgCGPA = (await Student.aggregate([
            { $group: { _id: null, avgCGPA: { $avg: '$cgpa' } } }
        ]))[0]?.avgCGPA || 0;

        const avgAttendance = (await Student.aggregate([
            { $group: { _id: null, avgAttendance: { $avg: '$attendance' } } }
        ]))[0]?.avgAttendance || 0;

        res.json({
            totalStudents,
            highRiskCount,
            mediumRiskCount,
            lowRiskCount,
            avgCGPA: avgCGPA.toFixed(2),
            avgAttendance: avgAttendance.toFixed(2)
        });
    } catch (error) {
        res.status(500).json({ message: 'Error fetching statistics: ' + error.message });
    }
};

// Update a student
exports.updateStudent = async (req, res) => {
    try {
        const { prn } = req.params;
        const updateData = req.body;

        // Recalculate risk score if CGPA or attendance is updated
        if (updateData.cgpa || updateData.attendance) {
            const student = await Student.findOne({ prn });
            if (student) {
                updateData.riskScore = calculateRiskScore(
                    updateData.cgpa || student.cgpa,
                    updateData.attendance || student.attendance
                );
            }
        }

        const student = await Student.findOneAndUpdate(
            { prn },
            updateData,
            { new: true }
        );

        if (!student) {
            return res.status(404).json({ message: 'Student not found' });
        }

        res.json(student);
    } catch (error) {
        res.status(500).json({ message: 'Error updating student: ' + error.message });
    }
};

// Delete a student
exports.deleteStudent = async (req, res) => {
    try {
        const { prn } = req.params;
        const student = await Student.findOneAndDelete({ prn });

        if (!student) {
            return res.status(404).json({ message: 'Student not found' });
        }

        res.json({ message: 'Student deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Error deleting student: ' + error.message });
    }
};
