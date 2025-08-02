import { 
  type User, 
  type InsertUser,
  type Subject,
  type InsertSubject,
  type Course,
  type InsertCourse,
  type Lesson,
  type InsertLesson,
  type Quiz,
  type InsertQuiz,
  type UserProgress,
  type InsertUserProgress,
  type Achievement,
  type InsertAchievement,
  type Certificate,
  type InsertCertificate,
  type MockTestResult,
  type InsertMockTestResult,
  type StudyPlan,
  type InsertStudyPlan,
  type PracticeResult,
  type InsertPracticeResult,
  type CourseWithSubject,
  type LessonWithProgress,
  type DashboardStats,
  type QuizWithResults,
  type StudyPlanWithProgress
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Users
  getUser(id: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;

  // Subjects
  getAllSubjects(): Promise<Subject[]>;
  getSubject(id: string): Promise<Subject | undefined>;
  createSubject(subject: InsertSubject): Promise<Subject>;

  // Courses
  getAllCourses(): Promise<CourseWithSubject[]>;
  getCoursesBySubject(subjectId: string): Promise<CourseWithSubject[]>;
  getCourse(id: string): Promise<CourseWithSubject | undefined>;
  createCourse(course: InsertCourse): Promise<Course>;
  searchCourses(query: string): Promise<CourseWithSubject[]>;

  // Lessons
  getLessonsByCourse(courseId: string, userId?: string): Promise<LessonWithProgress[]>;
  getLesson(id: string, userId?: string): Promise<LessonWithProgress | undefined>;
  createLesson(lesson: InsertLesson): Promise<Lesson>;

  // Quizzes
  getQuizByLesson(lessonId: string): Promise<Quiz | undefined>;
  getQuizzesByType(type: string, subject: string): Promise<QuizWithResults[]>;
  getQuizzesByCategory(category: string, difficulty?: string): Promise<Quiz[]>;
  createQuiz(quiz: InsertQuiz): Promise<Quiz>;
  generateQuiz(subject: string, category: string, difficulty: string, count: number): Promise<Quiz>;

  // User Progress
  getUserProgress(userId: string): Promise<UserProgress[]>;
  getCourseProgress(userId: string, courseId: string): Promise<{ completed: number; total: number }>;
  updateLessonProgress(progress: InsertUserProgress): Promise<UserProgress>;
  markLessonComplete(userId: string, lessonId: string, courseId: string, quizScore?: number): Promise<void>;

  // Mock Tests
  getMockTestResults(userId: string, subject?: string): Promise<MockTestResult[]>;
  createMockTestResult(result: InsertMockTestResult): Promise<MockTestResult>;

  // Study Plans
  getStudyPlan(userId: string, subject: string): Promise<StudyPlanWithProgress | undefined>;
  createStudyPlan(plan: InsertStudyPlan): Promise<StudyPlan>;
  updateStudyPlan(userId: string, subject: string, plan: Partial<InsertStudyPlan>): Promise<StudyPlan>;

  // Practice Results
  getPracticeResults(userId: string, category?: string): Promise<PracticeResult[]>;
  createPracticeResult(result: InsertPracticeResult): Promise<PracticeResult>;

  // Achievements
  getUserAchievements(userId: string): Promise<Achievement[]>;
  createAchievement(achievement: InsertAchievement): Promise<Achievement>;

  // Certificates
  getUserCertificates(userId: string): Promise<Certificate[]>;
  createCertificate(certificate: InsertCertificate): Promise<Certificate>;

  // Dashboard
  getDashboardStats(userId: string): Promise<DashboardStats>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User> = new Map();
  private subjects: Map<string, Subject> = new Map();
  private courses: Map<string, Course> = new Map();
  private lessons: Map<string, Lesson> = new Map();
  private quizzes: Map<string, Quiz> = new Map();
  private userProgress: Map<string, UserProgress> = new Map();
  private achievements: Map<string, Achievement> = new Map();
  private certificates: Map<string, Certificate> = new Map();
  private mockTestResults: Map<string, MockTestResult> = new Map();
  private studyPlans: Map<string, StudyPlan> = new Map();
  private practiceResults: Map<string, PracticeResult> = new Map();

  constructor() {
    this.initializeData();
  }

  private initializeData() {
    // Create demo user
    const demoUser: User = {
      id: "demo-user",
      username: "demo",
      email: "demo@edutracker.com",
      name: "Demo User",
      avatar: null,
      createdAt: new Date(),
    };
    this.users.set(demoUser.id, demoUser);

    // Create subjects - Focus on Algebra and Geometry
    const subjects: Subject[] = [
      { id: "algebra", name: "Algebra", description: "Algebraic concepts, equations, and problem solving", icon: "calculator", color: "blue" },
      { id: "geometry", name: "Geometry", description: "Geometric shapes, theorems, and spatial reasoning", icon: "shape", color: "green" },
      { id: "sat-prep", name: "SAT Prep", description: "Comprehensive SAT test preparation", icon: "graduation-cap", color: "purple" },
    ];

    subjects.forEach(subject => this.subjects.set(subject.id, subject));

    // Create courses - Algebra and Geometry focused
    const courses: Course[] = [
      {
        id: "algebra-basics",
        title: "Algebra Fundamentals",
        description: "Master basic algebraic concepts including variables, equations, and linear functions.",
        subjectId: "algebra",
        imageUrl: "https://images.unsplash.com/photo-1509228468518-180dd4864904?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=200",
        duration: "6 weeks",
        level: "beginner",
        totalLessons: 15,
        createdAt: new Date(),
      },
      {
        id: "geometry-foundations",
        title: "Geometry Foundations",
        description: "Explore geometric shapes, area, perimeter, and basic geometric theorems.",
        subjectId: "geometry",
        imageUrl: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=200",
        duration: "8 weeks",
        level: "beginner",
        totalLessons: 18,
        createdAt: new Date(),
      },
      {
        id: "sat-prep-math",
        title: "SAT Math Preparation",
        description: "Complete SAT math section preparation covering algebra, geometry, and data analysis.",
        subjectId: "sat-prep",
        imageUrl: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=200",
        duration: "12 weeks",
        level: "intermediate",
        totalLessons: 24,
        createdAt: new Date(),
      },
    ];

    courses.forEach(course => this.courses.set(course.id, course));

    // Create lessons for Algebra course
    const algebraLessons: Lesson[] = [
      {
        id: "algebra-1",
        courseId: "algebra-basics",
        title: "Variables and Expressions",
        description: "Understanding variables and algebraic expressions",
        videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
        duration: "12:30",
        orderIndex: 1,
        content: "Learn the basics of variables and how to write algebraic expressions.",
      },
      {
        id: "algebra-2",
        courseId: "algebra-basics",
        title: "Solving Linear Equations",
        description: "Methods for solving linear equations step by step",
        videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
        duration: "18:45",
        orderIndex: 2,
        content: "Master the techniques for solving linear equations systematically.",
      },
    ];

    // Create lessons for Geometry course
    const geometryLessons: Lesson[] = [
      {
        id: "geometry-1",
        courseId: "geometry-foundations",
        title: "Basic Shapes and Properties",
        description: "Introduction to geometric shapes and their properties",
        videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
        duration: "15:20",
        orderIndex: 1,
        content: "Explore different geometric shapes and understand their fundamental properties.",
      },
      {
        id: "geometry-2",
        courseId: "geometry-foundations",
        title: "Area and Perimeter",
        description: "Calculating area and perimeter of various shapes",
        videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
        duration: "20:15",
        orderIndex: 2,
        content: "Learn formulas and methods for calculating area and perimeter.",
      },
    ];

    // Create lessons for SAT Prep course
    const satLessons: Lesson[] = [
      {
        id: "sat-1",
        courseId: "sat-prep-math",
        title: "SAT Math Overview",
        description: "Introduction to SAT math sections and strategy",
        videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
        duration: "22:30",
        orderIndex: 1,
        content: "Understand the structure and format of the SAT math section.",
      },
      {
        id: "sat-2",
        courseId: "sat-prep-math",
        title: "Algebra for SAT",
        description: "Key algebraic concepts tested on the SAT",
        videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
        duration: "28:15",
        orderIndex: 2,
        content: "Master the algebraic skills needed for SAT success.",
      },
    ];

    [...algebraLessons, ...geometryLessons, ...satLessons].forEach(lesson => this.lessons.set(lesson.id, lesson));

    // Create mock tests and practice quizzes
    const quizzes: Quiz[] = [
      // Algebra Mock Test
      {
        id: "algebra-mock-test",
        lessonId: null,
        title: "Algebra Assessment Test",
        type: "mock_test",
        subject: "algebra",
        difficulty: "medium",
        category: "general",
        timeLimit: 45,
        questions: [
          {
            id: "q1",
            question: "Solve for x: 2x + 5 = 13",
            options: ["x = 3", "x = 4", "x = 5", "x = 6"],
            correctAnswer: 1,
            explanation: "Subtract 5 from both sides: 2x = 8, then divide by 2: x = 4"
          },
          {
            id: "q2", 
            question: "Simplify: 3x + 2x - x",
            options: ["4x", "5x", "6x", "2x"],
            correctAnswer: 0,
            explanation: "Combine like terms: 3x + 2x - x = 4x"
          },
          {
            id: "q3",
            question: "What is the slope of the line y = 2x + 3?",
            options: ["2", "3", "2x", "5"],
            correctAnswer: 0,
            explanation: "In the form y = mx + b, the coefficient of x (m) is the slope, which is 2"
          }
        ]
      },
      // Geometry Mock Test
      {
        id: "geometry-mock-test",
        lessonId: null,
        title: "Geometry Assessment Test",
        type: "mock_test",
        subject: "geometry",
        difficulty: "medium",
        category: "general",
        timeLimit: 45,
        questions: [
          {
            id: "q1",
            question: "What is the area of a rectangle with length 8 and width 5?",
            options: ["13", "26", "40", "80"],
            correctAnswer: 2,
            explanation: "Area = length × width = 8 × 5 = 40 square units"
          },
          {
            id: "q2",
            question: "How many sides does a hexagon have?",
            options: ["5", "6", "7", "8"],
            correctAnswer: 1,
            explanation: "A hexagon is a polygon with 6 sides"
          },
          {
            id: "q3",
            question: "What is the perimeter of a square with side length 7?",
            options: ["14", "21", "28", "49"],
            correctAnswer: 2,
            explanation: "Perimeter of a square = 4 × side length = 4 × 7 = 28"
          }
        ]
      },
      // SAT Prep Mock Test
      {
        id: "sat-mock-test",
        lessonId: null,
        title: "SAT Math Practice Test",
        type: "mock_test",
        subject: "sat-prep",
        difficulty: "medium",
        category: "general",
        timeLimit: 60,
        questions: [
          {
            id: "q1",
            question: "If 3x + 5 = 17, what is the value of x?",
            options: ["x = 3", "x = 4", "x = 5", "x = 6"],
            correctAnswer: 1,
            explanation: "Subtract 5 from both sides: 3x = 12, then divide by 3: x = 4"
          },
          {
            id: "q2",
            question: "What is the area of a circle with radius 6?",
            options: ["12π", "36π", "72π", "144π"],
            correctAnswer: 1,
            explanation: "Area = πr² = π(6)² = 36π"
          },
          {
            id: "q3",
            question: "If f(x) = 2x + 3, what is f(5)?",
            options: ["8", "10", "13", "15"],
            correctAnswer: 2,
            explanation: "f(5) = 2(5) + 3 = 10 + 3 = 13"
          }
        ]
      },
      // Practice quizzes
      {
        id: "algebra-basics-easy",
        lessonId: null,
        title: "Basic Equations Practice",
        type: "practice",
        subject: "algebra",
        difficulty: "easy",
        category: "linear_equations",
        timeLimit: 20,
        questions: [
          {
            id: "q1",
            question: "Solve: x + 3 = 7",
            options: ["x = 3", "x = 4", "x = 10", "x = 21"],
            correctAnswer: 1,
            explanation: "Subtract 3 from both sides: x = 7 - 3 = 4"
          },
          {
            id: "q2",
            question: "Solve: 2x = 10",
            options: ["x = 5", "x = 8", "x = 12", "x = 20"],
            correctAnswer: 0,
            explanation: "Divide both sides by 2: x = 10 ÷ 2 = 5"
          }
        ]
      }
    ];

    quizzes.forEach(quiz => this.quizzes.set(quiz.id, quiz));

    // Create some progress for demo user
    const progress: UserProgress[] = [
      {
        id: "progress-1",
        userId: "demo-user",
        courseId: "python-beginners",
        lessonId: "python-1",
        completed: true,
        completedAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
        quizScore: null,
      },
      {
        id: "progress-2",
        userId: "demo-user",
        courseId: "python-beginners",
        lessonId: "python-2",
        completed: true,
        completedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
        quizScore: null,
      },
      {
        id: "progress-3",
        userId: "demo-user",
        courseId: "chemistry-fundamentals",
        lessonId: null,
        completed: true,
        completedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
        quizScore: null,
      },
    ];

    progress.forEach(p => this.userProgress.set(p.id, p));

    // Create achievements
    const achievements: Achievement[] = [
      {
        id: "achievement-1",
        userId: "demo-user",
        type: "course_completion",
        title: "Course Completion",
        description: "Completed Chemistry Fundamentals",
        icon: "trophy",
        earnedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
      },
      {
        id: "achievement-2",
        userId: "demo-user",
        type: "streak",
        title: "7-Day Streak",
        description: "Studied for 7 consecutive days",
        icon: "fire",
        earnedAt: new Date(Date.now() - 24 * 60 * 60 * 1000),
      },
    ];

    achievements.forEach(a => this.achievements.set(a.id, a));
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(user => user.email === email);
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id, createdAt: new Date() };
    this.users.set(id, user);
    return user;
  }

  async getAllSubjects(): Promise<Subject[]> {
    return Array.from(this.subjects.values());
  }

  async getSubject(id: string): Promise<Subject | undefined> {
    return this.subjects.get(id);
  }

  async createSubject(insertSubject: InsertSubject): Promise<Subject> {
    const id = randomUUID();
    const subject: Subject = { ...insertSubject, id };
    this.subjects.set(id, subject);
    return subject;
  }

  async getAllCourses(): Promise<CourseWithSubject[]> {
    const courses = Array.from(this.courses.values());
    return courses.map(course => ({
      ...course,
      subject: this.subjects.get(course.subjectId)!,
    }));
  }

  async getCoursesBySubject(subjectId: string): Promise<CourseWithSubject[]> {
    const courses = Array.from(this.courses.values()).filter(course => course.subjectId === subjectId);
    return courses.map(course => ({
      ...course,
      subject: this.subjects.get(course.subjectId)!,
    }));
  }

  async getCourse(id: string): Promise<CourseWithSubject | undefined> {
    const course = this.courses.get(id);
    if (!course) return undefined;
    
    return {
      ...course,
      subject: this.subjects.get(course.subjectId)!,
    };
  }

  async createCourse(insertCourse: InsertCourse): Promise<Course> {
    const id = randomUUID();
    const course: Course = { ...insertCourse, id, createdAt: new Date() };
    this.courses.set(id, course);
    return course;
  }

  async searchCourses(query: string): Promise<CourseWithSubject[]> {
    const allCourses = await this.getAllCourses();
    const lowerQuery = query.toLowerCase();
    return allCourses.filter(course => 
      course.title.toLowerCase().includes(lowerQuery) ||
      course.description.toLowerCase().includes(lowerQuery) ||
      course.subject.name.toLowerCase().includes(lowerQuery)
    );
  }

  async getLessonsByCourse(courseId: string, userId?: string): Promise<LessonWithProgress[]> {
    const lessons = Array.from(this.lessons.values())
      .filter(lesson => lesson.courseId === courseId)
      .sort((a, b) => a.orderIndex - b.orderIndex);

    if (!userId) {
      return lessons;
    }

    const userProgressList = Array.from(this.userProgress.values()).filter(p => p.userId === userId);
    
    return lessons.map(lesson => {
      const progress = userProgressList.find(p => p.lessonId === lesson.id);
      return {
        ...lesson,
        completed: progress?.completed || false,
        quizScore: progress?.quizScore || undefined,
      };
    });
  }

  async getLesson(id: string, userId?: string): Promise<LessonWithProgress | undefined> {
    const lesson = this.lessons.get(id);
    if (!lesson) return undefined;

    if (!userId) {
      return lesson;
    }

    const progress = Array.from(this.userProgress.values()).find(p => 
      p.userId === userId && p.lessonId === id
    );

    return {
      ...lesson,
      completed: progress?.completed || false,
      quizScore: progress?.quizScore || undefined,
    };
  }

  async createLesson(insertLesson: InsertLesson): Promise<Lesson> {
    const id = randomUUID();
    const lesson: Lesson = { ...insertLesson, id };
    this.lessons.set(id, lesson);
    return lesson;
  }

  async getQuizByLesson(lessonId: string): Promise<Quiz | undefined> {
    return Array.from(this.quizzes.values()).find(quiz => quiz.lessonId === lessonId);
  }

  async createQuiz(insertQuiz: InsertQuiz): Promise<Quiz> {
    const id = randomUUID();
    const quiz: Quiz = { ...insertQuiz, id };
    this.quizzes.set(id, quiz);
    return quiz;
  }

  async getUserProgress(userId: string): Promise<UserProgress[]> {
    return Array.from(this.userProgress.values()).filter(p => p.userId === userId);
  }

  async getCourseProgress(userId: string, courseId: string): Promise<{ completed: number; total: number }> {
    const lessons = Array.from(this.lessons.values()).filter(l => l.courseId === courseId);
    const userProgressList = Array.from(this.userProgress.values()).filter(p => 
      p.userId === userId && p.courseId === courseId && p.completed
    );
    
    return {
      completed: userProgressList.length,
      total: lessons.length,
    };
  }

  async updateLessonProgress(insertProgress: InsertUserProgress): Promise<UserProgress> {
    const id = randomUUID();
    const progress: UserProgress = { ...insertProgress, id };
    this.userProgress.set(id, progress);
    return progress;
  }

  async markLessonComplete(userId: string, lessonId: string, courseId: string, quizScore?: number): Promise<void> {
    const existingProgress = Array.from(this.userProgress.values()).find(p => 
      p.userId === userId && p.lessonId === lessonId
    );

    if (existingProgress) {
      existingProgress.completed = true;
      existingProgress.completedAt = new Date();
      if (quizScore !== undefined) {
        existingProgress.quizScore = quizScore;
      }
    } else {
      const id = randomUUID();
      const progress: UserProgress = {
        id,
        userId,
        courseId,
        lessonId,
        completed: true,
        completedAt: new Date(),
        quizScore,
      };
      this.userProgress.set(id, progress);
    }
  }

  async getUserAchievements(userId: string): Promise<Achievement[]> {
    return Array.from(this.achievements.values())
      .filter(a => a.userId === userId)
      .sort((a, b) => b.earnedAt.getTime() - a.earnedAt.getTime());
  }

  async createAchievement(insertAchievement: InsertAchievement): Promise<Achievement> {
    const id = randomUUID();
    const achievement: Achievement = { ...insertAchievement, id, earnedAt: new Date() };
    this.achievements.set(id, achievement);
    return achievement;
  }

  async getUserCertificates(userId: string): Promise<Certificate[]> {
    return Array.from(this.certificates.values()).filter(c => c.userId === userId);
  }

  async createCertificate(insertCertificate: InsertCertificate): Promise<Certificate> {
    const id = randomUUID();
    const certificate: Certificate = { ...insertCertificate, id, issuedAt: new Date() };
    this.certificates.set(id, certificate);
    return certificate;
  }

  async getDashboardStats(userId: string): Promise<DashboardStats> {
    const userProgressList = await this.getUserProgress(userId);
    const completedLessons = userProgressList.filter(p => p.completed);
    const achievements = await this.getUserAchievements(userId);
    const certificates = await this.getUserCertificates(userId);

    // Calculate completed courses
    const completedCourses = new Set();
    for (const progress of completedLessons) {
      const courseProgress = await this.getCourseProgress(userId, progress.courseId);
      if (courseProgress.completed === courseProgress.total) {
        completedCourses.add(progress.courseId);
      }
    }

    // Mock weekly progress (lessons per day)
    const weeklyProgress = [3, 2, 1, 4, 2, 0, 5];

    // Get mock test and practice stats
    const mockTestResults = Array.from(this.mockTestResults.values()).filter(r => r.userId === userId);
    const practiceResults = Array.from(this.practiceResults.values()).filter(r => r.userId === userId);

    return {
      totalHours: completedLessons.length * 0.5, // Assume 30 min per lesson
      completedCourses: completedCourses.size,
      currentStreak: 7, // Mock streak
      certificates: certificates.length,
      weeklyProgress,
      mockTestsCompleted: mockTestResults.length,
      practiceQuestions: practiceResults.length,
    };
  }

  // Mock Tests
  async getQuizzesByType(type: string, subject: string): Promise<QuizWithResults[]> {
    const quizzes = Array.from(this.quizzes.values()).filter(quiz => 
      quiz.type === type && quiz.subject === subject
    );
    
    return quizzes.map(quiz => ({
      ...quiz,
      lastScore: 0, // Would calculate from results
      attempts: 0,
      averageScore: 0,
    }));
  }

  async getQuizzesByCategory(category: string, difficulty?: string): Promise<Quiz[]> {
    return Array.from(this.quizzes.values()).filter(quiz => {
      if (category !== "all" && quiz.category !== category) return false;
      if (difficulty && difficulty !== "all" && quiz.difficulty !== difficulty) return false;
      return quiz.type === "practice";
    });
  }

  async generateQuiz(subject: string, category: string, difficulty: string, count: number): Promise<Quiz> {
    // In a real app, this would generate questions from a question bank
    const id = randomUUID();
    const quiz: Quiz = {
      id,
      lessonId: null,
      title: `${subject} ${category} Practice`,
      type: "practice",
      subject,
      difficulty,
      category,
      timeLimit: count * 2, // 2 minutes per question
      questions: this.generateSampleQuestions(subject, category, difficulty, count),
    };
    
    this.quizzes.set(id, quiz);
    return quiz;
  }

  private generateSampleQuestions(subject: string, category: string, difficulty: string, count: number): any[] {
    // Sample question generation logic
    const questions = [];
    for (let i = 0; i < count; i++) {
      questions.push({
        id: `q${i + 1}`,
        question: `Sample ${subject} ${category} question ${i + 1}`,
        options: ["Option A", "Option B", "Option C", "Option D"],
        correctAnswer: Math.floor(Math.random() * 4),
        explanation: `This is the explanation for question ${i + 1}`,
      });
    }
    return questions;
  }

  async getMockTestResults(userId: string, subject?: string): Promise<MockTestResult[]> {
    return Array.from(this.mockTestResults.values())
      .filter(result => 
        result.userId === userId && 
        (!subject || result.subject === subject)
      )
      .sort((a, b) => b.completedAt.getTime() - a.completedAt.getTime());
  }

  async createMockTestResult(insertResult: InsertMockTestResult): Promise<MockTestResult> {
    const id = randomUUID();
    const result: MockTestResult = { ...insertResult, id };
    this.mockTestResults.set(id, result);
    return result;
  }

  // Study Plans
  async getStudyPlan(userId: string, subject: string): Promise<StudyPlanWithProgress | undefined> {
    const plan = Array.from(this.studyPlans.values()).find(p => 
      p.userId === userId && p.subject === subject
    );
    
    if (!plan) return undefined;

    // Calculate progress
    const totalTopics = (plan.recommendedTopics as string[]).length;
    const completedTopics = Math.floor(totalTopics * 0.3); // Mock 30% completion
    
    return {
      ...plan,
      completedTopics,
      totalTopics,
      progressPercentage: Math.round((completedTopics / totalTopics) * 100),
    };
  }

  async createStudyPlan(insertPlan: InsertStudyPlan): Promise<StudyPlan> {
    const id = randomUUID();
    const plan: StudyPlan = { ...insertPlan, id };
    this.studyPlans.set(id, plan);
    return plan;
  }

  async updateStudyPlan(userId: string, subject: string, updates: Partial<InsertStudyPlan>): Promise<StudyPlan> {
    const existingPlan = Array.from(this.studyPlans.values()).find(p => 
      p.userId === userId && p.subject === subject
    );
    
    if (!existingPlan) {
      throw new Error("Study plan not found");
    }

    Object.assign(existingPlan, updates);
    return existingPlan;
  }

  // Practice Results
  async getPracticeResults(userId: string, category?: string): Promise<PracticeResult[]> {
    return Array.from(this.practiceResults.values())
      .filter(result => 
        result.userId === userId && 
        (!category || result.category === category)
      )
      .sort((a, b) => b.completedAt.getTime() - a.completedAt.getTime());
  }

  async createPracticeResult(insertResult: InsertPracticeResult): Promise<PracticeResult> {
    const id = randomUUID();
    const result: PracticeResult = { ...insertResult, id };
    this.practiceResults.set(id, result);
    return result;
  }
}

export const storage = new MemStorage();
