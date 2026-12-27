
const { Book } = require('../models');
const { Op } = require('sequelize');

// GET all books
const getAllBooks = async (req, res) => {
    try {
        const {
            title,
            category,
            page = 1,
            limit = 10
        } = req.query;

        const pageNumber = Math.max(1, parseInt(page, 10) || 1);
        const limitNumber = Math.min(100, Math.max(1, parseInt(limit, 10) || 10));

        const where = {};

        if (title && typeof title === 'string') {
            where.title = {
                [Op.iLike]: `%${title}%`
            };
        }

        if (category && typeof category === 'string') {
            where.category = category;
        }

        const result = await Book.findAndCountAll({
            where,
            limit: limitNumber,
            offset: (pageNumber - 1) * limitNumber,
            order: [['id', 'ASC']]
        });

        return res.status(200).json({
            success: true,
            message: 'Books retrieved successfully',
            totalBooks: result.count,
            currentPage: pageNumber,
            totalPages: Math.ceil(result.count / limitNumber),
            data: result.rows
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: 'Failed to retrieve books'
        });
    }
};

// GET book by ID
const getBookById = async (req, res) => {
    try {
        const id = Number(req.params.id);

        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({
                success: false,
                message: 'Invalid book ID'
            });
        }

        const book = await Book.findByPk(id);

        if (!book) {
            return res.status(404).json({
                success: false,
                message: 'Book not found'
            });
        }

        return res.status(200).json({
            success: true,
            message: 'Book retrieved successfully',
            data: book
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: 'Failed to retrieve book'
        });
    }
};

// POST add book
const addBook = async (req, res) => {
    try {
        const { title, author, category, price, stock } = req.body;

        if (
            typeof title !== 'string' || !title.trim() ||
            typeof author !== 'string' || !author.trim() ||
            typeof category !== 'string' || !category.trim() ||
            !Number.isFinite(Number(price)) || Number(price) <= 0 ||
            !Number.isInteger(Number(stock)) || Number(stock) < 0
        ) {
            return res.status(400).json({
                success: false,
                message: 'Please provide valid book details'
            });
        }

        const book = await Book.create({
            title: title.trim(),
            author: author.trim(),
            category: category.trim(),
            price: Number(price),
            stock: Number(stock)
        });

        return res.status(201).json({
            success: true,
            message: 'Book added successfully',
            data: book
        });

    } catch (error) {
        return res.status(400).json({
            success: false,
            message: 'Unable to add book'
        });
    }
};

// PUT update book
const updateBook = async (req, res) => {
    try {
        const id = Number(req.params.id);

        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({
                success: false,
                message: 'Invalid book ID'
            });
        }

        const book = await Book.findByPk(id);

        if (!book) {
            return res.status(404).json({
                success: false,
                message: 'Book not found'
            });
        }

        const allowedFields = ['title', 'author', 'category', 'price', 'stock'];
        const updates = {};

        for (const field of allowedFields) {
            if (req.body[field] !== undefined) {
                updates[field] = req.body[field];
            }
        }

        if (Object.keys(updates).length === 0) {
            return res.status(400).json({
                success: false,
                message: 'No valid fields provided'
            });
        }

        if (
            ('title' in updates && (typeof updates.title !== 'string' || !updates.title.trim())) ||
            ('author' in updates && (typeof updates.author !== 'string' || !updates.author.trim())) ||
            ('category' in updates && (typeof updates.category !== 'string' || !updates.category.trim())) ||
            ('price' in updates && (!Number.isFinite(Number(updates.price)) || Number(updates.price) <= 0)) ||
            ('stock' in updates && (!Number.isInteger(Number(updates.stock)) || Number(updates.stock) < 0))
        ) {
            return res.status(400).json({
                success: false,
                message: 'Invalid book details'
            });
        }

        if (updates.price !== undefined) updates.price = Number(updates.price);
        if (updates.stock !== undefined) updates.stock = Number(updates.stock);

        await book.update(updates);

        return res.status(200).json({
            success: true,
            message: 'Book updated successfully',
            data: book
        });

    } catch (error) {
        return res.status(400).json({
            success: false,
            message: 'Unable to update book'
        });
    }
};

// DELETE book
const deleteBook = async (req, res) => {
    try {
        const id = Number(req.params.id);

        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({
                success: false,
                message: 'Invalid book ID'
            });
        }

        const book = await Book.findByPk(id);

        if (!book) {
            return res.status(404).json({
                success: false,
                message: 'Book not found'
            });
        }

        await book.destroy();

        return res.status(200).json({
            success: true,
            message: 'Book deleted successfully'
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: 'Unable to delete book'
        });
    }
};

module.exports = {
    getAllBooks,
    getBookById,
    addBook,
    updateBook,
    deleteBook
};
