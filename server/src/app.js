require('dotenv').config();
const express = require('express');
const cookieParser = require('cookie-parser');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const pino = require('pino-http')();
const { authLimiter, writeLimiter } = require('./middlewares/rateLimit');
const sanitize = require('./middlewares/sanitize');
const errorHandler = require('./middlewares/error');
const routes = require('./routes');

const app = express();

app.use(helmet());
app.use(cors({
  origin: process.env.CLIENT_ORIGIN?.split(',') || ['http://localhost:5173'],
  credentials: true
}));
app.use(express.json({ limit: '2mb' }));
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(morgan('dev'));
app.use(pino);
app.use(sanitize);

// Rate limiters
app.use('/api/auth', authLimiter);
app.use('/api', writeLimiter);

// API routes
app.use('/api', routes);

// Error handler
app.use(errorHandler);

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: { code: 404, message: 'Not Found' } });
});

module.exports = app;
