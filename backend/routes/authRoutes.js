
const express = require('express');
const router = express.Router();

const rateLimit = require('express-rate-limit');

const {
    login,
    logout
} = require('../controllers/authController');

// Q7: Login Rate Limiting
const loginLimiter = rateLimit({
    windowMs: 10 * 60 * 1000, // 10 minutes
    max: 5, // Maximum 5 attempts
    message: {
        success: false,
        message: 'Too many login attempts. Please try again after 10 minutes.'
    },
    standardHeaders: true,
    legacyHeaders: false
});

// Login route with rate limiter
router.post('/login', loginLimiter, login);

// Logout route
router.post('/logout', logout);

module.exports = router;
