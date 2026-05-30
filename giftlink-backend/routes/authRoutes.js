// authRoutes.js - Authentication routes: login, register, update user
const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { connectToDatabase } = require('../db');

const JWT_SECRET = process.env.JWT_SECRET || 'giftlink_secret';

// POST /api/auth/register
router.post('/register', async (req, res) => {
    try {
        const db = await connectToDatabase();
        const { firstName, lastName, email, password } = req.body;

        const existing = await db.collection('users').findOne({ email });
        if (existing) return res.status(400).json({ error: 'Email already registered' });

        const hashedPassword = await bcrypt.hash(password, 10);
        const result = await db.collection('users').insertOne({
            firstName,
            lastName,
            email,
            password: hashedPassword,
            createdAt: new Date()
        });

        const token = jwt.sign({ userId: result.insertedId, email }, JWT_SECRET, { expiresIn: '1h' });
        res.status(201).json({ token, email, firstName });
    } catch (err) {
        res.status(500).json({ error: 'Registration failed' });
    }
});

// POST /api/auth/login
router.post('/login', async (req, res) => {
    try {
        const db = await connectToDatabase();
        const { email, password } = req.body;

        const user = await db.collection('users').findOne({ email });
        if (!user) return res.status(401).json({ error: 'Invalid credentials' });

        const match = await bcrypt.compare(password, user.password);
        if (!match) return res.status(401).json({ error: 'Invalid credentials' });

        const token = jwt.sign({ userId: user._id, email }, JWT_SECRET, { expiresIn: '1h' });
        res.json({ token, email, firstName: user.firstName });
    } catch (err) {
        res.status(500).json({ error: 'Login failed' });
    }
});

// PUT /api/auth/update
router.put('/update', async (req, res) => {
    try {
        const db = await connectToDatabase();
        const authHeader = req.headers['authorization'];
        if (!authHeader) return res.status(401).json({ error: 'No token provided' });

        const token = authHeader.split(' ')[1];
        const decoded = jwt.verify(token, JWT_SECRET);

        const { firstName, lastName } = req.body;
        await db.collection('users').updateOne(
            { email: decoded.email },
            { $set: { firstName, lastName } }
        );
        res.json({ message: 'User updated successfully' });
    } catch (err) {
        res.status(500).json({ error: 'Update failed' });
    }
});

module.exports = router;
