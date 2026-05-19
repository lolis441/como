# Rwanda History Learning - Duolingo-Style Web Application

A full-stack web application that teaches the History of Rwanda using a Duolingo-style gamified learning experience. The platform delivers short, interactive lessons followed by quizzes, with engaging animations, progress tracking, and a rewarding user experience.

## 🎯 Project Overview

This application makes learning Rwandan history fun and engaging through:
- **Gamified Learning**: XP points, levels, and streaks
- **Interactive Quizzes**: Multiple choice, true/false, and matching questions
- **Beautiful Animations**: Smooth transitions using Framer Motion
- **Progress Tracking**: Monitor your learning journey
- **Responsive Design**: Works perfectly on mobile and desktop

## 🛠 Tech Stack

### Frontend
- **React 18** with Vite
- **React Router** for navigation
- **Framer Motion** for animations
- **CSS** for styling (modern, Duolingo-inspired design)

### Backend
- **Node.js** with Express
- **MySQL** database
- **JWT** for authentication
- **bcryptjs** for password hashing
- **CORS** for cross-origin requests

## 📋 Features

### ✅ Core Features (MVP)
- **User Authentication**: Secure registration and login system
- **Lesson System**: 6 comprehensive lessons covering:
  - Pre-colonial Rwanda (2 lessons)
  - Colonial Period (2 lessons)  
  - Independence & Post-Independence (2 lessons)
- **Interactive Quiz System**: Multiple question types with immediate feedback
- **Gamification**: XP points, levels, progress bars, and daily streaks
- **Progress Tracking**: Save completed lessons and quiz scores
- **Modern UI/UX**: Duolingo-inspired design with smooth animations

### 🎮 Gamification Elements
- **XP System**: Earn points for completing lessons
- **Levels**: Progress from Level 1 to Level 10+ (100 XP per level)
- **Daily Streaks**: Maintain consecutive learning days
- **Progress Bars**: Visual representation of completion
- **Achievement Animations**: Celebrate success with motion effects

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- MySQL Server
- Git

### Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd history
```

2. **Set up the Backend**
```bash
cd backend
npm install
```

3. **Configure Database**
```bash
# Create MySQL database
mysql -u root -p
CREATE DATABASE rwanda_history;

# Import database schema and seed data
mysql -u root -p rwanda_history < database.sql
mysql -u root -p rwanda_history < seed_data.sql
```

4. **Configure Environment Variables**
```bash
# Copy and edit the .env file
cp .env.example .env
# Edit .env with your database credentials
```

5. **Start the Backend Server**
```bash
npm run dev
# Server runs on http://localhost:5000
```

6. **Set up the Frontend** (in a new terminal)
```bash
cd ../frontend
npm install
```

7. **Start the Frontend Development Server**
```bash
npm run dev
# Application runs on http://localhost:5173
```

## 📁 Project Structure

```
history/
├── backend/
│   ├── controllers/          # Business logic
│   │   ├── authController.js
│   │   ├── lessonController.js
│   │   └── progressController.js
│   ├── routes/              # API routes
│   │   ├── auth.js
│   │   ├── lessons.js
│   │   └── progress.js
│   ├── config/              # Configuration files
│   ├── database.sql         # Database schema
│   ├── seed_data.sql        # Sample lessons and quizzes
│   ├── server.js            # Main server file
│   ├── package.json
│   └── .env                 # Environment variables
├── frontend/
│   ├── src/
│   │   ├── components/      # Reusable components
│   │   ├── context/         # React context
│   │   │   └── AuthContext.jsx
│   │   ├── pages/           # Page components
│   │   │   ├── LoginPage.jsx
│   │   │   ├── RegisterPage.jsx
│   │   │   ├── DashboardPage.jsx
│   │   │   └── LessonPage.jsx
│   │   ├── utils/           # Utility functions
│   │   ├── App.jsx          # Main app component
│   │   └── main.jsx         # Entry point
│   ├── public/
│   ├── package.json
│   └── vite.config.js
└── README.md
```

## 🗄 Database Schema

### Tables
- **users**: User accounts with XP and level tracking
- **lessons**: Historical content organized by topic
- **questions**: Quiz questions for each lesson
- **answers**: Multiple choice answers for questions
- **progress**: User progress tracking
- **streaks**: Daily streak information
- **user_sessions**: JWT token management

### Sample Data
The application includes 6 comprehensive lessons covering:
1. **Pre-colonial Rwanda**: Origins, traditional kingdom
2. **Colonial Period**: European arrival, Belgian rule
3. **Independence Era**: Path to independence, post-independence challenges

Each lesson includes:
- Rich historical content
- Learning objectives
- Interactive quiz questions (3-4 per lesson)
- XP rewards (15-20 points per lesson)

## 🔐 API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout
- `GET /api/auth/profile` - Get user profile

### Lessons
- `GET /api/lessons` - Get all lessons
- `GET /api/lessons/:id` - Get specific lesson
- `GET /api/lessons/:id/questions` - Get lesson questions
- `GET /api/lessons/topic/:topic` - Get lessons by topic

### Progress
- `GET /api/progress` - Get user progress
- `POST /api/progress` - Update progress
- `GET /api/progress/stats` - Get user statistics
- `GET /api/progress/leaderboard` - Get leaderboard

## 🎨 UI/UX Features

### Design Inspiration
- **Duolingo-style**: Colorful, friendly, and engaging
- **Mobile-first**: Responsive design for all devices
- **Card-based layout**: Easy-to-navigate lesson cards
- **Large clickable areas**: Touch-friendly interface

### Animations (Framer Motion)
- **Page transitions**: Smooth navigation between pages
- **Button interactions**: Hover and press effects
- **Quiz feedback**: Correct answer animations (green + bounce)
- **Error animations**: Shake effect for wrong answers
- **Progress animations**: Smooth progress bar fills
- **XP rewards**: Celebration animations on completion

### Color Scheme
- **Primary**: Green to Blue gradient (brand colors)
- **Success**: Green tones
- **Error**: Red tones
- **Warning**: Yellow/Orange tones
- **Info**: Blue tones

## 🧩 How It Works

### User Flow
1. **Registration/Login**: Create account or sign in
2. **Dashboard**: View progress, select lessons
3. **Lesson Reading**: Study historical content
4. **Quiz Time**: Answer interactive questions
5. **Instant Feedback**: Get immediate results
6. **XP Rewards**: Earn points and level up
7. **Progress Saved**: Track learning journey

### Learning Path
1. **Pre-colonial Rwanda** → **Colonial Period** → **Independence Era**
2. Each topic has 2 lessons (total 6 lessons)
3. Complete lessons in order or explore freely
4. Earn XP and maintain daily streaks

## 🔧 Development Notes

### Key Features Implemented
- ✅ JWT-based authentication with secure session management
- ✅ Responsive design with mobile-first approach
- ✅ Smooth animations using Framer Motion
- ✅ Gamification with XP, levels, and streaks
- ✅ Interactive quiz system with multiple question types
- ✅ Progress tracking and user statistics
- ✅ Modern UI inspired by Duolingo

### Security Features
- Password hashing with bcryptjs
- JWT token authentication
- CORS protection
- Input validation
- SQL injection prevention

### Performance Optimizations
- Efficient database queries with proper indexing
- Component-based React architecture
- Lazy loading for large content
- Optimized animations with Framer Motion

## 🚀 Deployment

### Backend Deployment
1. Set up MySQL database on production server
2. Configure environment variables
3. Install dependencies: `npm install --production`
4. Start server: `npm start`

### Frontend Deployment
1. Build for production: `npm run build`
2. Deploy dist/ folder to web server
3. Configure API endpoint to production backend

### Environment Variables
```env
# Backend .env
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=rwanda_history
JWT_SECRET=your_secure_jwt_secret
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Commit changes: `git commit -am 'Add feature'`
4. Push to branch: `git push origin feature-name`
5. Submit a pull request

## 📞 Support

For issues and questions:
- Check the troubleshooting section below
- Review the API documentation
- Examine the database schema

## 🔧 Troubleshooting

### Common Issues

**Database Connection Error**
- Ensure MySQL server is running
- Check database credentials in .env file
- Verify database exists: `CREATE DATABASE rwanda_history`

**CORS Errors**
- Ensure backend CORS is properly configured
- Check frontend API calls use correct base URL

**Authentication Issues**
- Verify JWT_SECRET is set in .env
- Check token expiration (7 days default)
- Clear browser localStorage if needed

**Animation Performance**
- Ensure Framer Motion is properly installed
- Check for conflicting CSS animations
- Test on target devices for performance

### Development Tips
- Use browser dev tools to inspect API calls
- Check MySQL logs for database errors
- Test with different screen sizes for responsiveness
- Monitor console for JavaScript errors

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- Inspired by Duolingo's gamified learning approach
- Historical content researched from academic sources
- Built with modern web technologies for best performance
- Designed to make learning history engaging and accessible

---

**Happy Learning! 🇷🇼**
