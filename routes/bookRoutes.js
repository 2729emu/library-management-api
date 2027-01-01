
const express = require('express');
const router = express.Router();

const Book = require('../models/Book');

// CREATE - Add a new book
router.post('/', async (req, res) => {
    try {
        const book = new Book(req.body);
        await book.save();

        res.status(201).json({
            message: 'Book added successfully',
            book
        });
    } catch (error) {
        if (error.code === 11000) {
            return res.status(400).json({
                message: 'A book with this ISBN already exists'
            });
        }

        if (error.name === 'ValidationError') {
            return res.status(400).json({
                message: error.message
            });
        }

        res.status(500).json({
            message: 'Server error'
        });
    }
});

// READ - Get all books
router.get('/', async (req, res) => {
    try {
        const books = await Book.find();

        res.status(200).json(books);
    } catch (error) {
        res.status(500).json({
            message: 'Server error'
        });
    }
});

// READ - Get one book
router.get('/:id', async (req, res) => {
    try {
        const book = await Book.findById(req.params.id);

        if (!book) {
            return res.status(404).json({
                message: 'Book not found'
            });
        }

        res.status(200).json(book);
    } catch (error) {
        if (error.name === 'CastError') {
            return res.status(400).json({
                message: 'Invalid book ID'
            });
        }

        res.status(500).json({
            message: 'Server error'
        });
    }
});

// UPDATE - Update a book
router.put('/:id', async (req, res) => {
    try {
        const book = await Book.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!book) {
            return res.status(404).json({
                message: 'Book not found'
            });
        }

        res.status(200).json({
            message: 'Book updated successfully',
            book
        });
    } catch (error) {
        if (error.code === 11000 || error.name === 'ValidationError') {
            return res.status(400).json({
                message: error.message
            });
        }

        if (error.name === 'CastError') {
            return res.status(400).json({
                message: 'Invalid book ID'
            });
        }

        res.status(500).json({
            message: 'Server error'
        });
    }
});

// DELETE - Delete a book
router.delete('/:id', async (req, res) => {
    try {
        const book = await Book.findByIdAndDelete(req.params.id);

        if (!book) {
            return res.status(404).json({
                message: 'Book not found'
            });
        }

        res.status(200).json({
            message: 'Book deleted successfully'
        });
    } catch (error) {
        if (error.name === 'CastError') {
            return res.status(400).json({
                message: 'Invalid book ID'
            });
        }

        res.status(500).json({
            message: 'Server error'
        });
    }
});

module.exports = router;
