
const bcrypt = require('bcryptjs');
const Customer = require('../models/Customer');

// LOGIN CONTROLLER
const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        // Check required fields
        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: 'Email and password are required'
            });
        }

        // Find customer in PostgreSQL
        const customer = await Customer.findOne({
            where: { email }
        });

        if (!customer) {
            return res.status(401).json({
                success: false,
                message: 'Invalid email or password'
            });
        }

        // Compare entered password with hashed password
        const isMatch = await bcrypt.compare(
            password,
            customer.password
        );

        if (!isMatch) {
            return res.status(401).json({
                success: false,
                message: 'Invalid email or password'
            });
        }

        // Create a new session after successful login
        req.session.regenerate((err) => {
            if (err) {
                return res.status(500).json({
                    success: false,
                    message: 'Could not create session'
                });
            }

            req.session.user = {
                id: customer.id,
                name: customer.name,
                email: customer.email,
                role: customer.role
            };

            req.session.save((saveError) => {
                if (saveError) {
                    return res.status(500).json({
                        success: false,
                        message: 'Could not save session'
                    });
                }

                res.status(200).json({
                    success: true,
                    message: 'Login successful',
                    user: req.session.user
                });
            });
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Login failed',
            error: error.message
        });
    }
};

// LOGOUT CONTROLLER
const logout = (req, res) => {
    req.session.destroy((err) => {
        if (err) {
            return res.status(500).json({
                success: false,
                message: 'Logout failed'
            });
        }

        res.clearCookie('connect.sid');

        res.status(200).json({
            success: true,
            message: 'Logout successful'
        });
    });
};

// REGISTER CONTROLLER (customer self-signup)
const register = async (req, res) => {
    try {
        const name = (req.body.name || '').trim();
        const email = (req.body.email || '').trim().toLowerCase();
        const password = req.body.password || '';

        if (!name || !email || !password) {
            return res.status(400).json({ success: false, message: 'Name, email and password are required' });
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            return res.status(400).json({ success: false, message: 'Please enter a valid email address' });
        }
        if (password.length < 6) {
            return res.status(400).json({ success: false, message: 'Password must be at least 6 characters' });
        }

        const existing = await Customer.findOne({ where: { email } });
        if (existing) {
            return res.status(409).json({ success: false, message: 'An account with this email already exists. Please sign in.' });
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        // Role is always forced to customer; never taken from the request body
        const customer = await Customer.create({ name, email, password: hashedPassword, role: 'customer' });

        req.session.regenerate((err) => {
            if (err) return res.status(500).json({ success: false, message: 'Could not create session' });
            req.session.user = { id: customer.id, name: customer.name, email: customer.email, role: customer.role };
            req.session.save((saveError) => {
                if (saveError) return res.status(500).json({ success: false, message: 'Could not save session' });
                res.status(201).json({ success: true, message: 'Account created successfully', user: req.session.user });
            });
        });
    } catch (error) {
        if (error.name === 'SequelizeUniqueConstraintError') {
            return res.status(409).json({ success: false, message: 'An account with this email already exists. Please sign in.' });
        }
        res.status(500).json({ success: false, message: 'Registration failed', error: error.message });
    }
};

module.exports = { login, logout, register };
