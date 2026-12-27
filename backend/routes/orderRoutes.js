
const express = require('express');
const router = express.Router();

const {
    placeOrder,
    getMyOrders
} = require('../controllers/orderController');

const isAuthenticated = require('../middleware/authMiddleware');

// Place a new order
router.post('/', isAuthenticated, placeOrder);

// Get logged-in customer's orders
router.get('/my-orders', isAuthenticated, getMyOrders);

module.exports = router;
