// db.js - MongoDB connection module
require('dotenv').config();
const { MongoClient } = require('mongodb');

let db;

async function connectToDatabase() {
    if (db) return db;
    const client = new MongoClient(process.env.MONGO_URL);
    await client.connect();
    db = client.db('giftdb');
    console.log('Connected to MongoDB');
    return db;
}

module.exports = { connectToDatabase };
