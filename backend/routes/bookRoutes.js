
const express = require('express');
const router = express.Router();

const {
    getAllBooks,
    getBookById,
    addBook,
    updateBook,
    deleteBook
} = require('../controllers/bookController');

const isAuthenticated = require('../middleware/authMiddleware');
const isAdmin = require('../middleware/adminMiddleware');

// GET all books
router.get('/', getAllBooks);

// GET book by ID
router.get('/:id', getBookById);

// POST new book
router.post('/', isAuthenticated, isAdmin, addBook);

// PUT update book
router.put('/:id', isAuthenticated, isAdmin, updateBook);

// DELETE book
router.delete('/:id', isAuthenticated, isAdmin, deleteBook);

module.exports = router;
