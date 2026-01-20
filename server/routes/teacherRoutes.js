const express = require('express');
const router = express.Router();
const multer = require('multer');
const queryController = require('../controllers/queryController');
const aiController = require('../controllers/aiController');
const uploadController = require('../controllers/uploadController');

// Lightweight in-memory rate limit (per process). Helps prevent burning Gemini quota.
function createRateLimiter({ windowMs, maxRequests }) {
    const buckets = new Map();

    return (req, res, next) => {
        const now = Date.now();
        const ip = req.ip || req.connection?.remoteAddress || 'unknown';
        const entry = buckets.get(ip) || { windowStart: now, count: 0 };

        if (now - entry.windowStart >= windowMs) {
            entry.windowStart = now;
            entry.count = 0;
        }

        entry.count += 1;
        buckets.set(ip, entry);

        if (entry.count > maxRequests) {
            const retryAfterSeconds = Math.max(1, Math.ceil((windowMs - (now - entry.windowStart)) / 1000));
            res.set('Retry-After', String(retryAfterSeconds));
            return res.status(429).json({
                message: 'Rate limit exceeded for chat. Please wait and retry.',
                retryAfterSeconds,
            });
        }

        next();
    };
}

const chatRateLimiter = createRateLimiter({
    windowMs: Number(process.env.CHAT_RATE_WINDOW_MS || 60_000),
    maxRequests: Number(process.env.CHAT_RATE_MAX || 6),
});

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
router.post('/chat', chatRateLimiter, aiController.getGeminiResponse);

// Gemini Health Check
router.get('/chat/health', aiController.checkGeminiHealth);

module.exports = router;