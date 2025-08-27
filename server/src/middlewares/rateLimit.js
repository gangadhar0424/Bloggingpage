const rateLimit = require('express-rate-limit');

const authLimiter = rateLimit({
  windowMs: 60 * 1000, // 1 minute
  max: 5,
  message: { error: { code: 429, message: 'Too many auth requests, please try again later.' } },
});

const writeLimiter = rateLimit({
  windowMs: 60 * 1000, // 1 minute
  max: 30,
  message: { error: { code: 429, message: 'Too many requests, please try again later.' } },
});

module.exports = { authLimiter, writeLimiter };
