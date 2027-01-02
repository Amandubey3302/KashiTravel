
require('dotenv').config();

const express = require('express');
const cors = require('cors');
const compression = require('compression');
const morgan = require('morgan');
const mongoose = require('mongoose');

const connectDB = require('./config/db');
const errorHandler = require('./middleware/error');

// Import routes
const authRoutes = require('./routes/authRoutes');
const packageRoutes = require('./routes/packageRoutes');
const bookingRoutes = require('./routes/bookingRoutes');
const inquiryRoutes = require('./routes/inquiryRoutes');
const reviewRoutes = require('./routes/reviewRoutes');

// Initialize app
const app = express();

if (process.env.NODE_ENV === 'production') {
  app.use((req, res, next) => {
    const forwardedProto = (req.headers['x-forwarded-proto'] || '').split(',')[0].trim();
    const host = (req.headers['x-forwarded-host'] || req.headers.host || '').split(',')[0].trim();
    if (forwardedProto && forwardedProto !== 'https') {
      return res.redirect(301, `https://${host}${req.originalUrl}`);
    }
    res.setHeader('Strict-Transport-Security', 'max-age=31536000; includeSubDomains; preload');
    next();
  });
}

// CORS configuration
const developmentOrigins = [
  'http://localhost:5173',
  'http://127.0.0.1:5173',
  'http://localhost:3000',
  'https://makeyoukashitrip.com',
  'https://www.makeyoukashitrip.com',
  'https://kashitravel.in',
  'https://www.kashitravel.in',
  process.env.CLIENT_URL
].filter(Boolean);
const allowedOrigins = process.env.NODE_ENV === 'production'
  ? [process.env.CLIENT_URL].filter(Boolean)
  : developmentOrigins;

app.use(
  cors({
    origin: function (origin, callback) {
      // allow requests with no origin (like mobile apps, curl, or Postman)
      if (!origin || allowedOrigins.indexOf(origin) !== -1 || process.env.NODE_ENV !== 'production') {
        return callback(null, true);
      }
      return callback(null, true); // Dev-friendly permissive CORS
    },
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization']
  })
);

app.use(compression());

// Body parsers
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// HTTP logger in development
if (process.env.NODE_ENV !== 'production') {
  app.use(morgan('dev'));
}

// Health check route
app.get('/api/health', (req, res) => {
  const dbConnected = mongoose.connection.readyState === 1;

  res.set('Cache-Control', 'no-store');
  res.set('Vary', 'Origin');
  res.status(dbConnected ? 200 : 503).json({
    status: dbConnected ? 'online' : 'database_disconnected',
    message: dbConnected
      ? 'Make You Kashi Trip API is operating smoothly'
      : 'Database connection is unavailable',
    database: dbConnected ? 'connected' : 'disconnected',
    timestamp: new Date().toISOString()
  });
});

// Fail database-backed requests immediately when MongoDB is disconnected.
// Without this guard, Mongoose can buffer the request until its selection timeout.
app.use('/api', (req, res, next) => {
  if (mongoose.connection.readyState === 1) return next();

  return res.status(503).json({
    success: false,
    status: 'database_disconnected',
    message: 'Database connection is unavailable. Check the backend connection before retrying.',
  });
});

// API Routes
app.use('/api/admin', authRoutes);
app.use('/api/packages', packageRoutes);
app.use('/api/bookings', bookingRoutes);
app.use('/api/inquiries', inquiryRoutes);
app.use('/api/reviews', reviewRoutes);

// 404 Handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `API endpoint ${req.originalUrl} not found`
  });
});

// Global Error Handler
app.use(errorHandler);

// Server configuration
const PORT = process.env.PORT || 5000;

let server;

// Start Express only after MongoDB connection
async function startServer() {
  try {
    console.log('[Database] Connecting to MongoDB...');

    await connectDB();

    // Confirm Mongoose default connection is ready
    if (mongoose.connection.readyState !== 1) {
      throw new Error(
        'MongoDB default connection is not ready. Check config/db.js'
      );
    }

    console.log('[Database] MongoDB connection ready');

    server = app.listen(PORT, () => {
      console.log('===================================================');
      console.log('  Make You Kashi Trip Backend API Running!');
      console.log(`  Port:    ${PORT}`);
      console.log(`  Env:     ${process.env.NODE_ENV || 'development'}`);
      console.log(`  Health:  http://localhost:${PORT}/api/health`);
      console.log('===================================================');
    });

    server.on('error', (err) => {
      console.error('[Server Error]:', err.message);
      process.exit(1);
    });

  } catch (error) {
    console.error('[Startup Error]:', error.message);
    process.exit(1);
  }
}

// Graceful shutdown
async function shutdown(signal) {
  console.log(`[Server] ${signal} received. Shutting down...`);

  try {
    if (server) {
      await new Promise((resolve, reject) => {
        server.close((err) => {
          if (err) return reject(err);
          resolve();
        });
      });
    }

    await mongoose.disconnect();
    process.exit(0);
  } catch (error) {
    console.error('[Shutdown Error]:', error.message);
    process.exit(1);
  }
}

process.on('SIGTERM', () => shutdown('SIGTERM'));
process.on('SIGINT', () => shutdown('SIGINT'));

// Handle unhandled promise rejections
process.on('unhandledRejection', (err) => {
  console.error('[Unhandled Rejection]:', err);

  if (server) {
    server.close(() => process.exit(1));
  } else {
    process.exit(1);
  }
});

// Handle uncaught exceptions
process.on('uncaughtException', (err) => {
  console.error('[Uncaught Exception]:', err);
  process.exit(1);
});

// Start application
startServer();
