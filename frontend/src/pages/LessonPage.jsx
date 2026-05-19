import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const LessonPage = () => {
  const { id } = useParams();
  const [lesson, setLesson] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [showResult, setShowResult] = useState(false);
  const [quizStarted, setQuizStarted] = useState(false);
  const [quizCompleted, setQuizCompleted] = useState(false);
  const [score, setScore] = useState(0);
  const [loading, setLoading] = useState(true);
  const [feedback, setFeedback] = useState('');
  const [xpEarned, setXpEarned] = useState(0);
  const { token } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    fetchLessonData();
  }, [id, token]);

  const fetchLessonData = async () => {
    try {
      const [lessonResponse, questionsResponse] = await Promise.all([
        fetch(`http://localhost:3000/api/lessons/${id}`, {
          headers: { 'Authorization': `Bearer ${token}` }
        }),
        fetch(`http://localhost:3000/api/lessons/${id}/questions`, {
          headers: { 'Authorization': `Bearer ${token}` }
        })
      ]);

      const lessonData = await lessonResponse.json();
      const questionsData = await questionsResponse.json();

      setLesson(lessonData);
      setQuestions(questionsData);
    } catch (error) {
      console.error('Failed to fetch lesson data:', error);
    } finally {
      setLoading(false);
    }
  };

  const startQuiz = () => {
    setQuizStarted(true);
    setCurrentQuestion(0);
    setScore(0);
    setSelectedAnswer(null);
    setShowResult(false);
    setQuizCompleted(false);
  };

  const handleAnswerSelect = (answerId) => {
    if (showResult) return;
    setSelectedAnswer(answerId);
  };

  const handleSubmitAnswer = () => {
    if (!selectedAnswer) return;

    const currentQ = questions[currentQuestion];
    const correctAnswer = currentQ.answers.find(a => a.is_correct);
    const isCorrect = selectedAnswer === correctAnswer.id;

    setShowResult(true);
    
    if (isCorrect) {
      setScore(score + 1);
      setFeedback('Correct! Well done! 🎉');
    } else {
      setFeedback(`Incorrect. The correct answer is: ${correctAnswer.answer_text}`);
    }

    setTimeout(() => {
      if (currentQuestion < questions.length - 1) {
        setCurrentQuestion(currentQuestion + 1);
        setSelectedAnswer(null);
        setShowResult(false);
        setFeedback('');
      } else {
        completeQuiz();
      }
    }, 2000);
  };

  const completeQuiz = async () => {
    const finalScore = Math.round((score + (showResult && questions[currentQuestion]?.answers.find(a => a.is_correct)?.id === selectedAnswer ? 1 : 0)) / questions.length * 100);
    const xp = Math.round(finalScore / 10) * lesson.xp_reward / 10;
    
    try {
      await fetch('http://localhost:3000/api/progress', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          lessonId: parseInt(id),
          completed: true,
          quizScore: finalScore,
          xpEarned: xp
        })
      });

      setXpEarned(xp);
      setQuizCompleted(true);
    } catch (error) {
      console.error('Failed to save progress:', error);
    }
  };

  const getTopicColor = (topic) => {
    switch (topic) {
      case 'pre-colonial':
        return 'from-purple-500 to-pink-500';
      case 'colonial':
        return 'from-blue-500 to-cyan-500';
      case 'independence':
        return 'from-green-500 to-emerald-500';
      default:
        return 'from-gray-500 to-gray-600';
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen lesson-bg flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center"
        >
          <div className="text-6xl mb-4 animate-bounce">🦉</div>
          <div className="text-2xl font-bold text-gray-800">Loading lesson...</div>
        </motion.div>
      </div>
    );
  }

  if (!lesson) {
    return (
      <div className="min-h-screen lesson-bg flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center"
        >
          <div className="text-6xl mb-4">😔</div>
          <div className="text-2xl font-bold text-gray-800">Lesson not found</div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen lesson-bg">
      {/* Header */}
      <motion.header
        initial={{ y: -20 }}
        animate={{ y: 0 }}
        className="bg-white/10 backdrop-blur-md border-b border-white/20"
      >
        <div className="max-w-4xl mx-auto px-4 py-4 flex justify-between items-center">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate('/dashboard')}
            className="bg-white/20 backdrop-blur-sm text-white px-4 py-2 rounded-lg hover:bg-white/30 transition-all"
          >
            ← Back to Dashboard
          </motion.button>
          <div className="text-white font-semibold">{lesson.title}</div>
        </div>
      </motion.header>

      <div className="max-w-4xl mx-auto px-4 py-8">
        {!quizStarted ? (
          // Lesson Content
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-2xl shadow-xl overflow-hidden"
          >
            {lesson.image_url && (
              <div className={`h-64 bg-gradient-to-br ${getTopicColor(lesson.topic)} flex items-center justify-center`}>
                <img 
                  src={lesson.image_url} 
                  alt={lesson.title}
                  className="h-full w-full object-cover"
                />
              </div>
            )}
            
            <div className="p-8">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="mb-6"
              >
                <div className="flex items-center gap-4 mb-4">
                  <span className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-3 py-1 rounded-full text-sm">
                    {lesson.topic.replace('-', ' ')}
                  </span>
                  <span className="text-gray-600 text-sm">+{lesson.xp_reward} XP</span>
                </div>
                
                <h1 className="text-3xl font-bold text-gray-800 mb-4">{lesson.title}</h1>
                
                {lesson.learning_objective && (
                  <div className="bg-blue-50 border-l-4 border-blue-500 p-4 mb-6">
                    <h3 className="font-semibold text-blue-800 mb-2">Learning Objective</h3>
                    <p className="text-blue-700">{lesson.learning_objective}</p>
                  </div>
                )}
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="prose max-w-none"
              >
                <div 
                  className="text-gray-700 leading-relaxed space-y-4"
                  dangerouslySetInnerHTML={{ __html: lesson.content.replace(/\n/g, '<br>') }}
                />
              </motion.div>

              {/* Rwanda Heritage Image Gallery */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="mt-8"
              >
                <h3 className="text-xl font-bold text-gray-800 mb-4">Explore Rwanda's Heritage</h3>
                <div className="image-gallery">
                  <img src="https://images.unsplash.com/photo-1549819093-3a9c1c9c6e23?w=400&q=80" alt="Rwanda Wildlife" className="gallery-image" />
                  <img src="https://images.unsplash.com/photo-1559827265-d77134983800?w=400&q=80" alt="Rwanda Mountains" className="gallery-image" />
                  <img src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&q=80" alt="Rwanda People" className="gallery-image" />
                  <img src="https://images.unsplash.com/photo-1519904981063-b0cf448d479e?w=400&q=80" alt="Modern Rwanda" className="gallery-image" />
                </div>
              </motion.div>

              <motion.button
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={startQuiz}
                className="mt-8 w-full bg-gradient-to-r from-green-500 to-blue-500 text-white py-4 rounded-lg font-semibold text-lg hover:from-green-600 hover:to-blue-600 transition-all"
              >
                Start Quiz ({questions.length} questions)
              </motion.button>
            </div>
          </motion.div>
        ) : !quizCompleted ? (
          // Quiz
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-2xl shadow-xl p-8"
          >
            {/* Progress */}
            <div className="mb-6">
              <div className="flex justify-between text-sm text-gray-600 mb-2">
                <span>Question {currentQuestion + 1} of {questions.length}</span>
                <span>Score: {score}</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
                  className="bg-gradient-to-r from-green-500 to-blue-500 h-2 rounded-full"
                />
              </div>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={currentQuestion}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.3 }}
              >
                <h2 className="text-2xl font-bold text-gray-800 mb-6">
                  {questions[currentQuestion]?.question_text}
                </h2>

                <div className="space-y-3 mb-6">
                  {questions[currentQuestion]?.answers.map((answer) => (
                    <motion.button
                      key={answer.id}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => handleAnswerSelect(answer.id)}
                      disabled={showResult}
                      className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
                        selectedAnswer === answer.id
                          ? showResult
                            ? answer.is_correct
                              ? 'border-green-500 bg-green-50'
                              : 'border-red-500 bg-red-50'
                            : 'border-blue-500 bg-blue-50'
                          : showResult && answer.is_correct
                          ? 'border-green-500 bg-green-50'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-gray-800">{answer.answer_text}</span>
                        {showResult && answer.is_correct && (
                          <span className="text-green-500 font-bold">✓</span>
                        )}
                        {showResult && selectedAnswer === answer.id && !answer.is_correct && (
                          <span className="text-red-500 font-bold">✗</span>
                        )}
                      </div>
                    </motion.button>
                  ))}
                </div>

                {feedback && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`p-4 rounded-lg mb-6 ${
                      feedback.includes('Correct') 
                        ? 'bg-green-50 border border-green-200 text-green-700'
                        : 'bg-red-50 border border-red-200 text-red-700'
                    }`}
                  >
                    {feedback}
                  </motion.div>
                )}

                {!showResult && (
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleSubmitAnswer}
                    disabled={!selectedAnswer}
                    className="w-full bg-gradient-to-r from-green-500 to-blue-500 text-white py-3 rounded-lg font-semibold hover:from-green-600 hover:to-blue-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Submit Answer
                  </motion.button>
                )}
              </motion.div>
            </AnimatePresence>
          </motion.div>
        ) : (
          // Quiz Completed
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-2xl shadow-xl p-8 text-center"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring" }}
              className="text-6xl mb-4"
            >
              🎉
            </motion.div>
            
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Quiz Completed!</h2>
            
            <div className="space-y-4 mb-8">
              <div className="text-2xl font-semibold text-green-500">
                Score: {Math.round((score / questions.length) * 100)}%
              </div>
              <div className="text-lg text-gray-600">
                You got {score} out of {questions.length} questions correct
              </div>
              <div className="text-xl font-bold text-blue-500">
                +{xpEarned} XP earned!
              </div>
            </div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate('/dashboard')}
              className="bg-gradient-to-r from-green-500 to-blue-500 text-white px-8 py-3 rounded-lg font-semibold hover:from-green-600 hover:to-blue-600 transition-all"
            >
              Back to Dashboard
            </motion.button>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default LessonPage;
