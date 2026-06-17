const rateLimit = require("express-rate-limit");

/**
 * Strict limiter for the login route to slow down brute-force attempts.
 */
const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 10, // 10 attempts per window per IP
  message: { success: false, message: "Too many login attempts. Please try again in 15 minutes." },
  standardHeaders: true,
  legacyHeaders: false,
});

/**
 * Looser limiter for the public contact form to prevent spam floods.
 */
const contactLimiter = rateLimit({
  windowMs: 60 * 60 * 1000, // 1 hour
  max: 8, // 8 messages per hour per IP
  message: { success: false, message: "Too many messages sent. Please try again later." },
  standardHeaders: true,
  legacyHeaders: false,
});

/**
 * General API limiter applied globally as a baseline safeguard.
 */
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 300,
  standardHeaders: true,
  legacyHeaders: false,
});

module.exports = { loginLimiter, contactLimiter, apiLimiter };
