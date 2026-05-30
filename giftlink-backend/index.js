// index.js - Server entry point
const natural = require('natural');
const app = require('./app');

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`GiftLink backend running on port ${PORT}`);
});
