// Get user progress
const getUserProgress = async (req, res) => {
  const db = req.app.locals.db;

  try {
    const [progress] = await db.execute(
      `SELECT p.*, l.title, l.topic, l.lesson_order 
       FROM progress p 
       JOIN lessons l ON p.lesson_id = l.id 
       WHERE p.user_id = ? 
       ORDER BY l.topic, l.lesson_order`,
      [req.user.userId]
    );

    res.json(progress);
  } catch (error) {
    console.error('Get progress error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Update or create progress
const updateProgress = async (req, res) => {
  const { lessonId, completed, quizScore, xpEarned } = req.body;
  const db = req.app.locals.db;

  try {
    // Check if progress already exists
    const [existing] = await db.execute(
      'SELECT id FROM progress WHERE user_id = ? AND lesson_id = ?',
      [req.user.userId, lessonId]
    );

    let result;
    if (existing.length > 0) {
      // Update existing progress
      [result] = await db.execute(
        'UPDATE progress SET completed = ?, quiz_score = ?, xp_earned = ?, completed_at = NOW() WHERE user_id = ? AND lesson_id = ?',
        [completed, quizScore, xpEarned, req.user.userId, lessonId]
      );
    } else {
      // Create new progress record
      [result] = await db.execute(
        'INSERT INTO progress (user_id, lesson_id, completed, quiz_score, xp_earned, completed_at) VALUES (?, ?, ?, ?, ?, NOW())',
        [req.user.userId, lessonId, completed, quizScore, xpEarned]
      );
    }

    // Update user XP and level
    if (xpEarned > 0) {
      await updateUserXP(db, req.user.userId, xpEarned);
    }

    res.json({
      message: 'Progress updated successfully',
      progressId: existing.length > 0 ? existing[0].id : result.insertId
    });
  } catch (error) {
    console.error('Update progress error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Get user stats (XP, level, streak)
const getUserStats = async (req, res) => {
  const db = req.app.locals.db;

  try {
    // Get user info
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

    // Get completed lessons count
    const [completedLessons] = await db.execute(
      'SELECT COUNT(*) as completed_count FROM progress WHERE user_id = ? AND completed = TRUE',
      [req.user.userId]
    );

    // Get total lessons count
    const [totalLessons] = await db.execute(
      'SELECT COUNT(*) as total_count FROM lessons'
    );

    const user = users[0];
    const streak = streaks[0] || { current_streak: 0, longest_streak: 0 };
    const completed = completedLessons[0].completed_count;
    const total = totalLessons[0].total_count;

    res.json({
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        xp_points: user.xp_points,
        level: user.level,
        current_streak: streak.current_streak,
        longest_streak: streak.longest_streak,
        completed_lessons: completed,
        total_lessons: total,
        progress_percentage: total > 0 ? Math.round((completed / total) * 100) : 0
      }
    });
  } catch (error) {
    console.error('Get user stats error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Update user XP and calculate new level
const updateUserXP = async (db, userId, xpToAdd) => {
  try {
    // Get current XP
    const [users] = await db.execute(
      'SELECT xp_points FROM users WHERE id = ?',
      [userId]
    );

    if (users.length === 0) return;

    const currentXP = users[0].xp_points;
    const newXP = currentXP + xpToAdd;

    // Calculate new level (100 XP per level)
    const newLevel = Math.floor(newXP / 100) + 1;

    // Update user XP and level
    await db.execute(
      'UPDATE users SET xp_points = ?, level = ? WHERE id = ?',
      [newXP, newLevel, userId]
    );
  } catch (error) {
    console.error('Update user XP error:', error);
  }
};

// Get leaderboard
const getLeaderboard = async (req, res) => {
  const db = req.app.locals.db;

  try {
    const [leaderboard] = await db.execute(
      `SELECT u.id, u.name, u.xp_points, u.level, s.current_streak 
       FROM users u 
       LEFT JOIN streaks s ON u.id = s.user_id 
       ORDER BY u.xp_points DESC 
       LIMIT 10`
    );

    res.json(leaderboard);
  } catch (error) {
    console.error('Get leaderboard error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = {
  getUserProgress,
  updateProgress,
  getUserStats,
  getLeaderboard
};
