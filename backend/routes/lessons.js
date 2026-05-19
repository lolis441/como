const express = require('express');
const jwt = require('jsonwebtoken');
const router = express.Router();
const { getAllLessons, getLessonById, getQuestionsByLessonId, getLessonsByTopic } = require('../controllers/lessonController');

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

// Get all lessons (protected)
router.get('/', authenticateToken, getAllLessons);

// Get lesson by ID (protected)
router.get('/:id', authenticateToken, getLessonById);

// Get questions for a lesson (protected)
router.get('/:lessonId/questions', authenticateToken, getQuestionsByLessonId);

// Get lessons by topic (protected)
router.get('/topic/:topic', authenticateToken, getLessonsByTopic);

module.exports = router;
