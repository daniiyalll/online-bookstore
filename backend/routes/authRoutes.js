
const express = require('express');
const router = express.Router();

const rateLimit = require('express-rate-limit');

const {
    login,
    logout,
    register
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

// Register rate limiter (looser than login so demo signups are not blocked)
const registerLimiter = rateLimit({
    windowMs: 10 * 60 * 1000,
    max: 20,
    message: { success: false, message: 'Too many registration attempts. Please try again after 10 minutes.' },
    standardHeaders: true,
    legacyHeaders: false
});

// Customer self-registration
router.post('/register', registerLimiter, register);

// Login route with rate limiter
router.post('/login', loginLimiter, login);

// Logout route
router.post('/logout', logout);

module.exports = router;
