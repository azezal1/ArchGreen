const express = require('express');
const router = express.Router();

// @route   GET /api/comments/:projectId/credits/:creditId
// @desc    Get comments for a credit
// @access  Private
router.get('/:projectId/credits/:creditId', (req, res) => {
  res.json({ message: 'Get comments endpoint' });
});

// @route   POST /api/comments/:projectId/credits/:creditId
// @desc    Add a comment
// @access  Private
router.post('/:projectId/credits/:creditId', (req, res) => {
  res.json({ message: 'Add comment endpoint' });
});

module.exports = router;