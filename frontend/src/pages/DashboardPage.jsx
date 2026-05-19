import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';

const DashboardPage = () => {
  const [lessons, setLessons] = useState([]);
  const [userStats, setUserStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedUnit, setSelectedUnit] = useState(1);
  const { user, token, logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    fetchDashboardData();
  }, [token]);

  const fetchDashboardData = async () => {
    try {
      const [lessonsResponse, statsResponse] = await Promise.all([
        fetch('http://localhost:3000/api/lessons', {
          headers: { 'Authorization': `Bearer ${token}` }
        }),
        fetch('http://localhost:3000/api/progress/stats', {
          headers: { 'Authorization': `Bearer ${token}` }
        })
      ]);

      const lessonsData = await lessonsResponse.json();
      const statsData = await statsResponse.json();

      setLessons(lessonsData);
      setUserStats(statsData.user);
    } catch (error) {
      console.error('Failed to fetch dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const getTopicData = (topic) => {
    switch (topic) {
      case 'pre-colonial':
        return {
          color: '#58cc02',
          lightColor: '#e5f8d6',
          icon: '🏛️',
          bgColor: 'linear-gradient(135deg, #9c27b0 0%, #e91e63 100%)'
        };
      case 'colonial':
        return {
          color: '#1cb0f6',
          lightColor: '#e8f7ff',
          icon: '🏴',
          bgColor: 'linear-gradient(135deg, #2196f3 0%, #00bcd4 100%)'
        };
      case 'independence':
        return {
          color: '#ffc800',
          lightColor: '#fff9e6',
          icon: '🇷🇼',
          bgColor: 'linear-gradient(135deg, #4caf50 0%, #8bc34a 100%)'
        };
      default:
        return {
          color: '#777',
          lightColor: '#f5f5f5',
          icon: '📚',
          bgColor: 'linear-gradient(135deg, #666 0%, #999 100%)'
        };
    }
  };

  const getLessonStatus = (lesson) => {
    // This would normally come from progress data
    const isCompleted = Math.random() > 0.7; // Mock completion
    const isLocked = false; // All lessons unlocked for now
    
    return { isCompleted, isLocked };
  };

  if (loading) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 to-blue-50"
      >
        <div className="text-center">
          <div className="text-6xl mb-4 animate-bounce">🦉</div>
          <div className="text-2xl font-bold text-gray-800">Loading your lessons...</div>
        </div>
      </motion.div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />

      {/* Header Section */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                Welcome back, {user?.name || 'Learner'}
              </h1>
              <p className="text-gray-600 mt-1">
                Continue your journey through Rwanda's history
              </p>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right">
                <div className="text-sm text-gray-500">Current Level</div>
                <div className="text-2xl font-bold text-blue-600">{userStats?.level || 1}</div>
              </div>
              <div className="text-right">
                <div className="text-sm text-gray-500">Total XP</div>
                <div className="text-2xl font-bold text-purple-600">{userStats?.xp_points || 0}</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Lessons Completed</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">{userStats?.completed_lessons || 0}</p>
              </div>
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <span className="text-xl">📚</span>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Current Streak</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">{userStats?.current_streak || 0} days</p>
              </div>
              <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                <span className="text-xl">🔥</span>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Progress</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">{userStats?.progress_percentage || 0}%</p>
              </div>
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <span className="text-xl">📈</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Recent Activity</h2>
        <div className="bg-white rounded-lg border border-gray-200">
          <div className="p-6">
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                  <span className="text-sm">✓</span>
                </div>
                <div className="flex-1">
                  <p className="font-medium text-gray-900">Completed "Pre-Colonial Rwanda"</p>
                  <p className="text-sm text-gray-500">2 hours ago • Earned 50 XP</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                  <span className="text-sm">🏆</span>
                </div>
                <div className="flex-1">
                  <p className="font-medium text-gray-900">Achievement Unlocked: History Explorer</p>
                  <p className="text-sm text-gray-500">1 day ago • 5 lessons completed</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center">
                  <span className="text-sm">🔥</span>
                </div>
                <div className="flex-1">
                  <p className="font-medium text-gray-900">3 Day Streak!</p>
                  <p className="text-sm text-gray-500">2 days ago • Keep it going!</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Lessons Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Your Lessons</h2>
          <div className="flex gap-2">
            <button className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors">
              All Lessons
            </button>
            <button className="px-4 py-2 bg-white text-gray-700 border border-gray-300 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors">
              In Progress
            </button>
            <button className="px-4 py-2 bg-white text-gray-700 border border-gray-300 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors">
              Completed
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {lessons.map((lesson, index) => {
            const topicData = getTopicData(lesson.topic);
            const { isCompleted, isLocked } = getLessonStatus(lesson);
            
            return (
              <div
                key={lesson.id}
                className={`bg-white rounded-lg border ${
                  isLocked ? 'border-gray-200 opacity-60' : 'border-gray-200 hover:shadow-md'
                } transition-shadow cursor-pointer`}
                onClick={() => !isLocked && navigate(`/lesson/${lesson.id}`)}
              >
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className={`w-12 h-12 ${topicData.bgClass} rounded-lg flex items-center justify-center`}>
                      <span className="text-xl">{topicData.icon}</span>
                    </div>
                    {isCompleted && (
                      <span className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs font-medium">
                        Completed
                      </span>
                    )}
                    {isLocked && (
                      <span className="bg-gray-100 text-gray-600 px-2 py-1 rounded-full text-xs font-medium">
                        Locked
                      </span>
                    )}
                  </div>
                  
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{lesson.title}</h3>
                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">{lesson.description}</p>
                  
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-4 text-gray-500">
                      <span>{lesson.questions_count} questions</span>
                      <span>{lesson.xp_reward} XP</span>
                    </div>
                    {!isLocked && (
                      <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        <div className="w-full bg-white/20 rounded-full h-3">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${userStats.progress_percentage || 0}%` }}
            transition={{ duration: 1, delay: 0.5 }}
            className="bg-white h-3 rounded-full"
          />
        </div>
      </div>

      {/* Floating Action Button */}
      <motion.button
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.5, type: "spring" }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => navigate('/leaderboard')}
        className="fixed bottom-6 right-6 w-14 h-14 bg-orange-500 hover:bg-orange-600 text-white rounded-full shadow-lg flex items-center justify-center font-bold text-xl"
      >
        🏆
      </motion.button>
      
      <Footer />
    </div>
  );
};

export default DashboardPage;
