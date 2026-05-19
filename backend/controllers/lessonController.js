// Get all lessons
const getAllLessons = async (req, res) => {
  const db = req.app.locals.db;

  try {
    const [lessons] = await db.execute(
      'SELECT id, title, topic, lesson_order, image_url, learning_objective, xp_reward FROM lessons ORDER BY topic, lesson_order'
    );

    res.json(lessons);
  } catch (error) {
    console.error('Get lessons error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Get lesson by ID
const getLessonById = async (req, res) => {
  const { id } = req.params;
  const db = req.app.locals.db;

  try {
    const [lessons] = await db.execute(
      'SELECT * FROM lessons WHERE id = ?',
      [id]
    );

    if (lessons.length === 0) {
      return res.status(404).json({ message: 'Lesson not found' });
    }

    res.json(lessons[0]);
  } catch (error) {
    console.error('Get lesson error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Get questions for a lesson
const getQuestionsByLessonId = async (req, res) => {
  const { lessonId } = req.params;
  const db = req.app.locals.db;

  try {
    const [questions] = await db.execute(
      'SELECT * FROM questions WHERE lesson_id = ? ORDER BY question_order',
      [lessonId]
    );

    // Get answers for each question
    const questionsWithAnswers = await Promise.all(
      questions.map(async (question) => {
        const [answers] = await db.execute(
          'SELECT * FROM answers WHERE question_id = ? ORDER BY id',
          [question.id]
        );
        return {
          ...question,
          answers
        };
      })
    );

    res.json(questionsWithAnswers);
  } catch (error) {
    console.error('Get questions error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Get lessons by topic
const getLessonsByTopic = async (req, res) => {
  const { topic } = req.params;
  const db = req.app.locals.db;

  try {
    const [lessons] = await db.execute(
      'SELECT id, title, topic, lesson_order, image_url, learning_objective, xp_reward FROM lessons WHERE topic = ? ORDER BY lesson_order',
      [topic]
    );

    res.json(lessons);
  } catch (error) {
    console.error('Get lessons by topic error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = {
  getAllLessons,
  getLessonById,
  getQuestionsByLessonId,
  getLessonsByTopic
};
