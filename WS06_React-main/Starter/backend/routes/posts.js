
const express = require('express');
const { isValidObjectId } = require('mongoose');
const Post = require('../models/Post');

const router = express.Router();

// POST - Create a new post
router.post('/', async (req, res) => {
  try {
    const { title, content, author } = req.body;

    const post = await Post.create({
      title,
      content,
      author
    });

    res.status(201).json(post);
  } catch (error) {
    if (error.name === 'ValidationError') {
      return res.status(400).json({
        error: error.message
      });
    }

    res.status(500).json({
      error: 'Internal server error'
    });
  }
});

// GET - Retrieve all posts
router.get('/', async (req, res) => {
  try {
    const posts = await Post.find().sort({ createdAt: -1 });
    res.json(posts);
  } catch (error) {
    res.status(500).json({
      error: 'Internal server error'
    });
  }
});

// GET - Retrieve a single post
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;

    if (!isValidObjectId(id)) {
      return res.status(400).json({
        error: 'Invalid post ID'
      });
    }

    const post = await Post.findById(id);

    if (!post) {
      return res.status(404).json({
        error: 'Post not found'
      });
    }

    res.json(post);
  } catch (error) {
    res.status(500).json({
      error: 'Internal server error'
    });
  }
});

// Task 3 - PUT - Update a post
router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { title, content, author } = req.body;

    if (!isValidObjectId(id)) {
      return res.status(400).json({
        error: 'Invalid post ID'
      });
    }

    const post = await Post.findByIdAndUpdate(
      id,
      { title, content, author },
      { new: true, runValidators: true }
    );

    if (!post) {
      return res.status(404).json({
        error: 'Post not found'
      });
    }

    res.json(post);
  } catch (error) {
    if (error.name === 'ValidationError') {
      return res.status(400).json({
        error: error.message
      });
    }

    res.status(500).json({
      error: 'Internal server error'
    });
  }
});

// Task 4 - DELETE - Delete a post
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;

    if (!isValidObjectId(id)) {
      return res.status(400).json({
        error: 'Invalid post ID'
      });
    }

    const post = await Post.findByIdAndDelete(id);

    if (!post) {
      return res.status(404).json({
        error: 'Post not found'
      });
    }

    res.json({
      message: 'Post deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      error: 'Internal server error'
    });
  }
});

module.exports = router;
