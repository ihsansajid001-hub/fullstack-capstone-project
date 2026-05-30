// giftRoutes.js - Routes for gifts API
const express = require('express');
const router = express.Router();
const { connectToDatabase } = require('../db');

// GET /api/gifts - list all gifts
router.get('/', async (req, res) => {
    try {
        const db = await connectToDatabase();
        const gifts = await db.collection('gifts').find({}).toArray();
        res.json(gifts);
    } catch (err) {
        res.status(500).json({ error: 'Failed to fetch gifts' });
    }
});

// GET /api/gifts/:id - get a single gift by id
router.get('/:id', async (req, res) => {
    try {
        const db = await connectToDatabase();
        const { ObjectId } = require('mongodb');
        const gift = await db.collection('gifts').findOne({ _id: new ObjectId(req.params.id) });
        if (!gift) return res.status(404).json({ error: 'Gift not found' });
        res.json(gift);
    } catch (err) {
        res.status(500).json({ error: 'Failed to fetch gift' });
    }
});

module.exports = router;
