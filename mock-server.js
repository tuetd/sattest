import express from 'express';
import cors from 'cors';

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

// Mock dashboard data
const mockDashboardData = {
  stats: {
    totalHours: 45,
    completedCourses: 3,
    currentStreak: 7,
    certificates: 2,
    weeklyProgress: [2, 3, 1, 4, 2, 1, 0],
    mockTestsCompleted: 5,
    practiceQuestions: 150
  },
  currentCourses: [
    {
      id: "1",
      title: "Algebra Fundamentals",
      description: "Master the basics of algebra",
      subjectId: "1",
      imageUrl: null,
      duration: "8 weeks",
      level: "intermediate",
      totalLessons: 20,
      createdAt: new Date(),
      subject: { 
        id: "1",
        name: "Algebra",
        description: "Algebraic concepts and operations",
        icon: "📐",
        color: "#3B82F6"
      },
      lessonsRemaining: 5,
      progress: 75
    },
    {
      id: "2", 
      title: "Geometry Essentials",
      description: "Learn geometric concepts and proofs",
      subjectId: "2",
      imageUrl: null,
      duration: "6 weeks",
      level: "advanced",
      totalLessons: 15,
      createdAt: new Date(),
      subject: { 
        id: "2",
        name: "Geometry",
        description: "Geometric shapes and properties",
        icon: "📏",
        color: "#10B981"
      },
      lessonsRemaining: 3,
      progress: 85
    }
  ],
  recentAchievements: [
    {
      id: "1",
      title: "First Steps",
      description: "Complete your first lesson",
      icon: "🎯",
      userId: "user1",
      type: "lesson_completion",
      earnedAt: new Date()
    },
    {
      id: "2",
      title: "Streak Master",
      description: "Maintain a 7-day study streak",
      icon: "🔥",
      userId: "user1",
      type: "streak",
      earnedAt: new Date()
    }
  ]
};

// Dashboard API endpoint
app.get('/api/dashboard', (req, res) => {
  res.json(mockDashboardData);
});

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', message: 'Mock API server is running' });
});

app.listen(PORT, () => {
  console.log(`Mock API server running on http://localhost:${PORT}`);
  console.log(`Dashboard API available at http://localhost:${PORT}/api/dashboard`);
});
