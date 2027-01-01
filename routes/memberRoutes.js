
const express = require('express');
const router = express.Router();

const Member = require('../models/Member');

// CREATE - Add a new member
router.post('/', async (req, res) => {
    try {
        const member = new Member(req.body);
        await member.save();

        res.status(201).json({
            message: 'Member registered successfully',
            member
        });
    } catch (error) {
        if (error.code === 11000) {
            return res.status(400).json({
                message: 'A member with this email already exists'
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

// READ - Get all members
router.get('/', async (req, res) => {
    try {
        const members = await Member.find();

        res.status(200).json(members);
    } catch (error) {
        res.status(500).json({
            message: 'Server error'
        });
    }
});

// READ - Get one member
router.get('/:id', async (req, res) => {
    try {
        const member = await Member.findById(req.params.id);

        if (!member) {
            return res.status(404).json({
                message: 'Member not found'
            });
        }

        res.status(200).json(member);
    } catch (error) {
        if (error.name === 'CastError') {
            return res.status(400).json({
                message: 'Invalid member ID'
            });
        }

        res.status(500).json({
            message: 'Server error'
        });
    }
});

// UPDATE - Update a member
router.put('/:id', async (req, res) => {
    try {
        const member = await Member.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!member) {
            return res.status(404).json({
                message: 'Member not found'
            });
        }

        res.status(200).json({
            message: 'Member updated successfully',
            member
        });
    } catch (error) {
        if (error.code === 11000 || error.name === 'ValidationError') {
            return res.status(400).json({
                message: error.message
            });
        }

        if (error.name === 'CastError') {
            return res.status(400).json({
                message: 'Invalid member ID'
            });
        }

        res.status(500).json({
            message: 'Server error'
        });
    }
});

// DELETE - Delete a member
router.delete('/:id', async (req, res) => {
    try {
        const member = await Member.findByIdAndDelete(req.params.id);

        if (!member) {
            return res.status(404).json({
                message: 'Member not found'
            });
        }

        res.status(200).json({
            message: 'Member deleted successfully'
        });
    } catch (error) {
        if (error.name === 'CastError') {
            return res.status(400).json({
                message: 'Invalid member ID'
            });
        }

        res.status(500).json({
            message: 'Server error'
        });
    }
});

module.exports = router;
