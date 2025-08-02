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
  type CourseWithSubject,
  type LessonWithProgress,
  type DashboardStats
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
  createQuiz(quiz: InsertQuiz): Promise<Quiz>;

  // User Progress
  getUserProgress(userId: string): Promise<UserProgress[]>;
  getCourseProgress(userId: string, courseId: string): Promise<{ completed: number; total: number }>;
  updateLessonProgress(progress: InsertUserProgress): Promise<UserProgress>;
  markLessonComplete(userId: string, lessonId: string, courseId: string, quizScore?: number): Promise<void>;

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

    // Create subjects
    const subjects: Subject[] = [
      { id: "math", name: "Mathematics", description: "Mathematical concepts and problem solving", icon: "calculator", color: "blue" },
      { id: "science", name: "Science", description: "Scientific principles and experiments", icon: "flask", color: "green" },
      { id: "programming", name: "Programming", description: "Software development and coding", icon: "code", color: "purple" },
      { id: "languages", name: "Languages", description: "Foreign language learning", icon: "language", color: "orange" },
      { id: "business", name: "Business", description: "Business and entrepreneurship", icon: "chart-line", color: "red" },
      { id: "arts", name: "Arts", description: "Creative arts and design", icon: "paint-brush", color: "indigo" },
    ];

    subjects.forEach(subject => this.subjects.set(subject.id, subject));

    // Create courses
    const courses: Course[] = [
      {
        id: "python-beginners",
        title: "Python for Beginners",
        description: "Learn Python programming from scratch with hands-on projects and real-world examples.",
        subjectId: "programming",
        imageUrl: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=200",
        duration: "8 weeks",
        level: "beginner",
        totalLessons: 24,
        createdAt: new Date(),
      },
      {
        id: "advanced-calculus",
        title: "Advanced Calculus",
        description: "Master differential and integral calculus with step-by-step explanations and practice problems.",
        subjectId: "math",
        imageUrl: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=200",
        duration: "12 weeks",
        level: "advanced",
        totalLessons: 30,
        createdAt: new Date(),
      },
      {
        id: "chemistry-fundamentals",
        title: "Chemistry Fundamentals",
        description: "Explore the building blocks of matter through interactive experiments and clear explanations.",
        subjectId: "science",
        imageUrl: "https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=200",
        duration: "10 weeks",
        level: "beginner",
        totalLessons: 20,
        createdAt: new Date(),
      },
    ];

    courses.forEach(course => this.courses.set(course.id, course));

    // Create lessons for Python course
    const pythonLessons: Lesson[] = [
      {
        id: "python-1",
        courseId: "python-beginners",
        title: "Getting Started",
        description: "Introduction to Python and setting up your development environment",
        videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
        duration: "8:45",
        orderIndex: 1,
        content: "In this lesson, you'll learn how to install Python and set up your first development environment.",
      },
      {
        id: "python-2",
        courseId: "python-beginners",
        title: "Python Basics",
        description: "Basic syntax, variables, and data types in Python",
        videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
        duration: "15:22",
        orderIndex: 2,
        content: "Learn about Python's basic syntax and fundamental concepts.",
      },
      {
        id: "python-3",
        courseId: "python-beginners",
        title: "Introduction to Variables",
        description: "Understanding variables and data types",
        videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
        duration: "12:34",
        orderIndex: 3,
        content: "Variables are fundamental in programming. Learn how to create and use them effectively.",
      },
      {
        id: "python-4",
        courseId: "python-beginners",
        title: "Data Types",
        description: "Working with different data types in Python",
        videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
        duration: "18:15",
        orderIndex: 4,
        content: "Explore Python's built-in data types and how to work with them.",
      },
      {
        id: "python-5",
        courseId: "python-beginners",
        title: "Working with Strings",
        description: "String manipulation and formatting",
        videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
        duration: "22:08",
        orderIndex: 5,
        content: "Master string operations and formatting techniques in Python.",
      },
    ];

    pythonLessons.forEach(lesson => this.lessons.set(lesson.id, lesson));

    // Create a sample quiz
    const sampleQuiz: Quiz = {
      id: "python-3-quiz",
      lessonId: "python-3",
      title: "Variables Quiz",
      questions: [
        {
          id: "q1",
          question: "Which of the following is the correct way to create a variable in Python?",
          options: [
            "var my_variable = 10",
            "my_variable = 10",
            "let my_variable = 10;",
            "int my_variable = 10;"
          ],
          correctAnswer: 1,
          explanation: "In Python, you create variables by simply assigning a value using the = operator."
        },
        {
          id: "q2",
          question: "What data type would the variable 'age = 25' be?",
          options: [
            "String",
            "Float",
            "Integer",
            "Boolean"
          ],
          correctAnswer: 2,
          explanation: "25 is a whole number, so Python automatically assigns it the integer data type."
        }
      ]
    };

    this.quizzes.set(sampleQuiz.id, sampleQuiz);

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

    return {
      totalHours: completedLessons.length * 0.5, // Assume 30 min per lesson
      completedCourses: completedCourses.size,
      currentStreak: 7, // Mock streak
      certificates: certificates.length,
      weeklyProgress,
    };
  }
}

export const storage = new MemStorage();
