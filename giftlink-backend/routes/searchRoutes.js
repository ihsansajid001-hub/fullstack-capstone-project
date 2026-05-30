// searchRoutes.js - Search and filter gifts by category
const express = require('express');
const router = express.Router();
const { connectToDatabase } = require('../db');

// GET /api/search?category=electronics&name=phone
router.get('/', async (req, res) => {
    try {
        const db = await connectToDatabase();
        const { category, name, condition, age_years } = req.query;

        let query = {};

        if (category) {
            query.category = { $regex: category, $options: 'i' };
        }
        if (name) {
            query.name = { $regex: name, $options: 'i' };
        }
        if (condition) {
            query.condition = { $regex: condition, $options: 'i' };
        }
        if (age_years) {
            query.age_years = { $lte: parseInt(age_years) };
        }

        const results = await db.collection('gifts').find(query).toArray();
        res.json(results);
    } catch (err) {
        res.status(500).json({ error: 'Search failed' });
    }
});

module.exports = router;
