import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertUserSchema, insertCourseSchema, insertLessonSchema, insertQuizSchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // Demo user middleware - in a real app, this would be authentication
  const getCurrentUser = () => "demo-user";

  // Users
  app.get("/api/users/me", async (req, res) => {
    const userId = getCurrentUser();
    const user = await storage.getUser(userId);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    res.json(user);
  });

  // Subjects
  app.get("/api/subjects", async (req, res) => {
    const subjects = await storage.getAllSubjects();
    res.json(subjects);
  });

  // Courses
  app.get("/api/courses", async (req, res) => {
    const { subject, search } = req.query;
    
    let courses;
    if (search) {
      courses = await storage.searchCourses(search as string);
    } else if (subject) {
      courses = await storage.getCoursesBySubject(subject as string);
    } else {
      courses = await storage.getAllCourses();
    }

    // Add progress for each course
    const userId = getCurrentUser();
    const coursesWithProgress = await Promise.all(
      courses.map(async (course) => {
        const progress = await storage.getCourseProgress(userId, course.id);
        return {
          ...course,
          progress: progress.total > 0 ? Math.round((progress.completed / progress.total) * 100) : 0,
          completedLessons: progress.completed,
        };
      })
    );

    res.json(coursesWithProgress);
  });

  app.get("/api/courses/:id", async (req, res) => {
    const course = await storage.getCourse(req.params.id);
    if (!course) {
      return res.status(404).json({ message: "Course not found" });
    }

    const userId = getCurrentUser();
    const progress = await storage.getCourseProgress(userId, course.id);
    
    res.json({
      ...course,
      progress: progress.total > 0 ? Math.round((progress.completed / progress.total) * 100) : 0,
      completedLessons: progress.completed,
    });
  });

  // Lessons
  app.get("/api/courses/:courseId/lessons", async (req, res) => {
    const userId = getCurrentUser();
    const lessons = await storage.getLessonsByCourse(req.params.courseId, userId);
    res.json(lessons);
  });

  app.get("/api/lessons/:id", async (req, res) => {
    const userId = getCurrentUser();
    const lesson = await storage.getLesson(req.params.id, userId);
    if (!lesson) {
      return res.status(404).json({ message: "Lesson not found" });
    }
    res.json(lesson);
  });

  app.post("/api/lessons/:id/complete", async (req, res) => {
    const userId = getCurrentUser();
    const lesson = await storage.getLesson(req.params.id);
    if (!lesson) {
      return res.status(404).json({ message: "Lesson not found" });
    }

    const { quizScore } = req.body;
    await storage.markLessonComplete(userId, req.params.id, lesson.courseId, quizScore);
    
    res.json({ message: "Lesson marked as complete" });
  });

  // Quizzes
  app.get("/api/lessons/:lessonId/quiz", async (req, res) => {
    const quiz = await storage.getQuizByLesson(req.params.lessonId);
    if (!quiz) {
      return res.status(404).json({ message: "Quiz not found" });
    }
    res.json(quiz);
  });

  // Submit quiz
  app.post("/api/quizzes/:id/submit", async (req, res) => {
    const { answers } = req.body;
    const quiz = await storage.getQuizByLesson(req.params.id);
    if (!quiz) {
      return res.status(404).json({ message: "Quiz not found" });
    }

    // Calculate score
    const questions = quiz.questions as any[];
    let correct = 0;
    const results = questions.map((question, index) => {
      const isCorrect = answers[index] === question.correctAnswer;
      if (isCorrect) correct++;
      return {
        questionId: question.id,
        correct: isCorrect,
        correctAnswer: question.correctAnswer,
        explanation: question.explanation,
      };
    });

    const score = Math.round((correct / questions.length) * 100);

    res.json({
      score,
      results,
      passed: score >= 70,
    });
  });

  // Progress
  app.get("/api/progress", async (req, res) => {
    const userId = getCurrentUser();
    const progress = await storage.getUserProgress(userId);
    res.json(progress);
  });

  // Achievements
  app.get("/api/achievements", async (req, res) => {
    const userId = getCurrentUser();
    const achievements = await storage.getUserAchievements(userId);
    res.json(achievements);
  });

  // Certificates
  app.get("/api/certificates", async (req, res) => {
    const userId = getCurrentUser();
    const certificates = await storage.getUserCertificates(userId);
    res.json(certificates);
  });

  // Dashboard
  app.get("/api/dashboard", async (req, res) => {
    const userId = getCurrentUser();
    const stats = await storage.getDashboardStats(userId);
    
    // Get current courses
    const allCourses = await storage.getAllCourses();
    const currentCourses = [];
    
    for (const course of allCourses.slice(0, 2)) { // Get first 2 courses
      const progress = await storage.getCourseProgress(userId, course.id);
      const progressPercent = progress.total > 0 ? Math.round((progress.completed / progress.total) * 100) : 0;
      
      if (progressPercent > 0 && progressPercent < 100) {
        currentCourses.push({
          ...course,
          progress: progressPercent,
          lessonsRemaining: progress.total - progress.completed,
        });
      }
    }

    // Get recent achievements
    const achievements = await storage.getUserAchievements(userId);
    
    res.json({
      stats,
      currentCourses,
      recentAchievements: achievements.slice(0, 3),
    });
  });

  const httpServer = createServer(app);
  return httpServer;
}
