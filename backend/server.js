
require('dotenv').config();

const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const session = require('express-session');

const authRoutes = require('./routes/authRoutes');
const isAuthenticated = require('./middleware/authMiddleware');
const isAdmin = require('./middleware/adminMiddleware');
const requestLogger = require('./middleware/requestLogger');
const bookRoutes = require('./routes/bookRoutes');
const orderRoutes = require('./routes/orderRoutes');
const { getAllBooks, getBookById } = require('./controllers/bookController');
const { placeOrder } = require('./controllers/orderController');

const app = express();
const PORT = 5000;

// Q7: Security Middleware
app.use(helmet());

app.use(cors({
    origin: ['http://localhost:5173', 'http://127.0.0.1:5173'],
    credentials: true
}));

// Parse JSON
app.use(express.json());

// Session Configuration
app.use(session({
    secret: process.env.SESSION_SECRET || 'bookstore-secret-key',
    resave: false,
    saveUninitialized: false,
    cookie: {
        httpOnly: true,
        secure: false,
        sameSite: 'lax',
        maxAge: 1000 * 60 * 30
    }
}));

// Request Logger
app.use(requestLogger);

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/books', bookRoutes);
app.use('/api/orders', orderRoutes);

// Q1: Direct routes (same controllers as the /api routes)
app.get('/books', getAllBooks);
app.get('/books/:id', getBookById);
app.get('/search', getAllBooks);
app.post('/orders', isAuthenticated, placeOrder);

// Q1: Welcome Route
app.get('/', (req, res) => {
    res.status(200).send(
        'Welcome to Online Bookstore Management System!'
    );
});

// Q2: Customer Dashboard
app.get('/dashboard', isAuthenticated, (req, res) => {
    res.status(200).json({
        success: true,
        message: 'Welcome to Customer Dashboard',
        user: req.session.user
    });
});

// Q2: Admin Dashboard
app.get(
    '/admin/dashboard',
    isAuthenticated,
    isAdmin,
    (req, res) => {
        res.status(200).json({
            success: true,
            message: 'Welcome to Admin Dashboard'
        });
    }
);

// Q2: Admin-only Book Management Test
app.post(
    '/admin/books',
    isAuthenticated,
    isAdmin,
    (req, res) => {
        res.status(201).json({
            success: true,
            message: 'Admin can manage books'
        });
    }
);

// Start Server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
