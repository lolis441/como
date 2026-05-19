const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// Register user
const register = async (req, res) => {
  const { name, email, password } = req.body;
  const db = req.app.locals.db;

  try {
    // Check if user already exists
    const [existingUsers] = await db.execute(
      'SELECT id FROM users WHERE email = ?',
      [email]
    );

    if (existingUsers.length > 0) {
      return res.status(400).json({ message: 'User already exists' });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user
    const [result] = await db.execute(
      'INSERT INTO users (name, email, password) VALUES (?, ?, ?)',
      [name, email, hashedPassword]
    );

    // Create streak record for new user
    await db.execute(
      'INSERT INTO streaks (user_id, current_streak, longest_streak, last_active) VALUES (?, 0, 0, CURDATE())',
      [result.insertId]
    );

    // Generate JWT token
    const token = jwt.sign(
      { userId: result.insertId, email },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    // Store session token
    await db.execute(
      'INSERT INTO user_sessions (user_id, token, expires_at) VALUES (?, ?, DATE_ADD(NOW(), INTERVAL 7 DAY))',
      [result.insertId, token]
    );

    res.status(201).json({
      message: 'User created successfully',
      token,
      user: {
        id: result.insertId,
        name,
        email,
        xp_points: 0,
        level: 1
      }
    });
  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Login user
const login = async (req, res) => {
  const { email, password } = req.body;
  const db = req.app.locals.db;

  try {
    // Find user
    const [users] = await db.execute(
      'SELECT id, name, email, password, xp_points, level FROM users WHERE email = ?',
      [email]
    );

    if (users.length === 0) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const user = users[0];

    // Check password
    const isValidPassword = await bcrypt.compare(password, user.password);

    if (!isValidPassword) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    // Update streak
    await updateStreak(db, user.id);

    // Generate JWT token
    const token = jwt.sign(
      { userId: user.id, email },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    // Store session token
    await db.execute(
      'INSERT INTO user_sessions (user_id, token, expires_at) VALUES (?, ?, DATE_ADD(NOW(), INTERVAL 7 DAY))',
      [user.id, token]
    );

    res.json({
      message: 'Login successful',
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        xp_points: user.xp_points,
        level: user.level
      }
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Update streak function
const updateStreak = async (db, userId) => {
  try {
    const [streaks] = await db.execute(
      'SELECT current_streak, longest_streak, last_active FROM streaks WHERE user_id = ?',
      [userId]
    );

    if (streaks.length === 0) {
      // Create new streak record
      await db.execute(
        'INSERT INTO streaks (user_id, current_streak, longest_streak, last_active) VALUES (?, 1, 1, CURDATE())',
        [userId]
      );
    } else {
      const streak = streaks[0];
      const today = new Date().toISOString().split('T')[0];
      const lastActive = streak.last_active ? new Date(streak.last_active).toISOString().split('T')[0] : null;

      if (lastActive === today) {
        // Already active today, no change
        return;
      } else if (lastActive === new Date(Date.now() - 86400000).toISOString().split('T')[0]) {
        // Active yesterday, increment streak
        const newStreak = streak.current_streak + 1;
        const newLongest = Math.max(newStreak, streak.longest_streak);
        await db.execute(
          'UPDATE streaks SET current_streak = ?, longest_streak = ?, last_active = CURDATE() WHERE user_id = ?',
          [newStreak, newLongest, userId]
        );
      } else {
        // Streak broken, reset to 1
        await db.execute(
          'UPDATE streaks SET current_streak = 1, last_active = CURDATE() WHERE user_id = ?',
          [userId]
        );
      }
    }
  } catch (error) {
    console.error('Streak update error:', error);
  }
};

// Logout user
const logout = async (req, res) => {
  const token = req.headers.authorization?.split(' ')[1];
  const db = req.app.locals.db;

  try {
    if (token) {
      // Remove session token
      await db.execute(
        'DELETE FROM user_sessions WHERE token = ?',
        [token]
      );
    }

    res.json({ message: 'Logout successful' });
  } catch (error) {
    console.error('Logout error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = {
  register,
  login,
  logout
};
