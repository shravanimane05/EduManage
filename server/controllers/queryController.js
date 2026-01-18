const Query = require('../models/Query');

// Student: Submit a new query 
exports.submitQuery = async (req, res) => {
    try {
        const newQuery = new Query(req.body);
        const savedQuery = await newQuery.save();
        res.status(201).json(savedQuery);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// Teacher: Get all queries 
exports.getAllQueries = async (req, res) => {
    try {
        const queries = await Query.find().sort({ createdAt: -1 });
        res.json(queries);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Teacher: Update query status or reply 
exports.updateQuery = async (req, res) => {
    try {
        const updatedQuery = await Query.findByIdAndUpdate(
            req.params.id,
            { $set: req.body },
            { new: true }
        );
        res.json(updatedQuery);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};