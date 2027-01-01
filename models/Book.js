
const mongoose = require('mongoose');

const bookSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, 'Book title is required'],
        trim: true
    },

    author: {
        type: String,
        required: [true, 'Author name is required'],
        trim: true
    },

    isbn: {
        type: String,
        required: [true, 'ISBN is required'],
        unique: true,
        trim: true
    },

    publishedYear: {
        type: Number,
        required: [true, 'Published year is required'],
        min: [0, 'Published year cannot be negative'],
        max: [new Date().getFullYear(), 'Published year cannot be in the future']
    },

    available: {
        type: Boolean,
        default: true
    }
});

module.exports = mongoose.model('Book', bookSchema);
