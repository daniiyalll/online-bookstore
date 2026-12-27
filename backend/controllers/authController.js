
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

module.exports = { login, logout };
