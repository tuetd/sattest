export interface User {
  id: string;
  email?: string;
  firstName?: string;
  lastName?: string;
  profileImageUrl?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Subject {
  id: string;
  name: string;
  description: string;
  color: string;
  icon: string;
}

export interface Course {
  id: string;
  subjectId: string;
  title: string;
  description: string;
  difficulty: 'easy' | 'medium' | 'hard';
  estimatedTime: number;
  lessonsCount: number;
  completedLessons: number;
  isCompleted: boolean;
}

export interface Lesson {
  id: string;
  courseId: string;
  title: string;
  content: string;
  videoUrl?: string;
  duration: number;
  order: number;
  isCompleted: boolean;
}

export interface Question {
  id: string;
  text: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  difficulty: 'easy' | 'medium' | 'hard';
  category: string;
  tags: string[];
}

export interface Quiz {
  id: string;
  title: string;
  description: string;
  questions: Question[];
  timeLimit: number;
  category: string;
  difficulty: 'easy' | 'medium' | 'hard';
}

export interface UserProgress {
  id: string;
  userId: string;
  courseId?: string;
  lessonId?: string;
  quizId?: string;
  progress: number;
  completedAt?: Date;
  score?: number;
  timeSpent: number;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
  unlockedAt?: Date;
}

export interface Certificate {
  id: string;
  userId: string;
  courseId: string;
  issuedAt: Date;
  certificateUrl: string;
}

export interface Testimonial {
  id: string;
  name: string;
  grade: string;
  quote: string;
  rating: number;
  improvement: string;
}

export interface ParentQuote {
  id: string;
  name: string;
  quote: string;
}

export interface Benefit {
  title: string;
  description?: string;
  icon?: string;
}

export interface HowItWorksStep {
  title: string;
  description: string;
  image?: string;
}