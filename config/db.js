// config/db.js
// This reads the secret database address from the .env file, so the password is kept hidden .
require('dotenv').config();

module.exports = { URI: process.env.MONGODB_URI };

