const express = require('express');
const router = express.Router();
const queryController = require('../controllers/queryController');

// Submit a new query 
router.post('/query', queryController.submitQuery);

// Get student performance (Mock logic for now)
router.get('/performance/:prn', (req, res) => {
    res.json({ message: "Performance data for " + req.params.prn });
});

module.exports = router;