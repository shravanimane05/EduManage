const express = require('express');
const router = express.Router();
const multer = require('multer');
const queryController = require('../controllers/queryController');
const aiController = require('../controllers/aiController');
const uploadController = require('../controllers/uploadController');

// Setup multer for file uploads
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'uploads/');
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + '-' + file.originalname);
    }
});

const upload = multer({ 
    storage,
    fileFilter: (req, file, cb) => {
        if (file.mimetype === 'text/csv' || file.mimetype === 'application/vnd.ms-excel' || file.mimetype === 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet') {
            cb(null, true);
        } else {
            cb(new Error('Only CSV and Excel files are allowed'), false);
        }
    }
});

// Student Data Upload Routes
router.post('/upload-students', upload.single('file'), uploadController.uploadStudentData);

// Student Search & Fetch Routes
router.get('/students', uploadController.getAllStudents);
router.get('/students/search', uploadController.searchStudents);
router.get('/students/:prn', uploadController.getStudentByPRN);
router.get('/high-risk', uploadController.getHighRiskStudents);
router.get('/statistics', uploadController.getStatistics);

// Student Update & Delete Routes
router.patch('/students/:prn', uploadController.updateStudent);
router.delete('/students/:prn', uploadController.deleteStudent);

// Get all student queries 
router.get('/queries', queryController.getAllQueries);

// Reply to or solve a query 
router.patch('/query/:id', queryController.updateQuery);

// Gemini Chatbot interaction
router.post('/chat', aiController.getGeminiResponse);

module.exports = router;