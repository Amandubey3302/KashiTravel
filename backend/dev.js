require('dotenv').config();

// Keep local development isolated from the production MongoDB URI in .env.
process.env.NODE_ENV = 'development';
process.env.MONGO_URI = process.env.DEV_MONGO_URI || 'mongodb://127.0.0.1:27017/makeyoukashitrip';
process.env.CLIENT_URL = process.env.DEV_CLIENT_URL || 'http://localhost:5173';

require('./server');
