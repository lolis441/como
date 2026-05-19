const express = require('express');
const jwt = require('jsonwebtoken');
const router = express.Router();
const { register, login, logout } = require('../controllers/authController');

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

// Register route
router.post('/register', register);

// Login route
router.post('/login', login);

// Logout route
router.post('/logout', logout);

// Protected route example
router.get('/profile', authenticateToken, async (req, res) => {
  const db = req.app.locals.db;
  
  try {
    const [users] = await db.execute(
      'SELECT id, name, email, xp_points, level FROM users WHERE id = ?',
      [req.user.userId]
    );

    if (users.length === 0) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Get streak info
    const [streaks] = await db.execute(
      'SELECT current_streak, longest_streak FROM streaks WHERE user_id = ?',
      [req.user.userId]
    );

    const user = users[0];
    const streak = streaks[0] || { current_streak: 0, longest_streak: 0 };

    res.json({
      user: {
        ...user,
        current_streak: streak.current_streak,
        longest_streak: streak.longest_streak
      }
    });
  } catch (error) {
    console.error('Profile error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
