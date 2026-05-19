const express = require('express');
const jwt = require('jsonwebtoken');
const router = express.Router();
const { getUserProgress, updateProgress, getUserStats, getLeaderboard } = require('../controllers/progressController');

// Middleware to verify JWT token
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ message: 'Access token required' });
  }

  jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
    if (err) {
      return res.status(403).json({ message: 'Invalid or expired token' });
    }
    req.user = user;
    next();
  });
};

// Get user progress
router.get('/', authenticateToken, getUserProgress);

// Update progress
router.post('/', authenticateToken, updateProgress);

// Get user stats
router.get('/stats', authenticateToken, getUserStats);

// Get leaderboard
router.get('/leaderboard', authenticateToken, getLeaderboard);

module.exports = router;
