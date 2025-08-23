import { Injectable } from '@angular/core';
import { Observable, of, BehaviorSubject } from 'rxjs';
import { delay } from 'rxjs/operators';
import { 
  User, Subject, Course, Lesson, Question, Quiz, 
  UserProgress, Achievement, Certificate, Testimonial, 
  ParentQuote, Benefit, HowItWorksStep 
} from '../models';

@Injectable({
  providedIn: 'root'
})
export class DataService {
  private currentUser = new BehaviorSubject<User | null>(null);
  currentUser$ = this.currentUser.asObservable();

  constructor() {
    // Demo user for development
    this.setCurrentUser({
      id: 'demo-user',
      email: 'demo@aceprep.com',
      firstName: 'Demo',
      lastName: 'Student',
      profileImageUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
      createdAt: new Date(),
      updatedAt: new Date()
    });
  }

  setCurrentUser(user: User | null): void {
    this.currentUser.next(user);
  }

  getCurrentUser(): Observable<User | null> {
    return this.currentUser$;
  }

  // Mock data methods
  getTestimonials(): Observable<Testimonial[]> {
    const testimonials: Testimonial[] = [
      {
        id: '1',
        name: 'Sarah M.',
        grade: '11th Grade',
        quote: 'My SAT score improved by 280 points in just 6 weeks! The AI explanations made everything click.',
        rating: 5,
        improvement: '+280 points'
      },
      {
        id: '2',
        name: 'Marcus T.',
        grade: '10th Grade',
        quote: 'Finally understand algebra! The step-by-step breakdowns are amazing.',
        rating: 5,
        improvement: '+2 letter grades'
      },
      {
        id: '3',
        name: 'Emma L.',
        grade: '12th Grade',
        quote: 'Geometry proofs used to terrify me. Now I actually enjoy them!',
        rating: 5,
        improvement: '+150 points'
      },
      {
        id: '4',
        name: 'David R.',
        grade: '9th Grade',
        quote: 'The practice questions adapt to my level perfectly. Never too easy or too hard.',
        rating: 5,
        improvement: '+3 letter grades'
      },
      {
        id: '5',
        name: 'Zoe K.',
        grade: '11th Grade',
        quote: 'Best math help I\'ve ever had. The AI tutor is available 24/7!',
        rating: 5,
        improvement: '+200 points'
      }
    ];
    return of(testimonials).pipe(delay(300));
  }

  getParentQuotes(): Observable<ParentQuote[]> {
    const parentQuotes: ParentQuote[] = [
      {
        id: '1',
        name: 'Jennifer M., Parent',
        quote: 'My daughter went from struggling with math to actually enjoying it. Her confidence has completely transformed.'
      },
      {
        id: '2',
        name: 'Michael K., Teacher',
        quote: 'I recommend AcePrep to all my students. The personalized approach and instant feedback are game-changers.'
      }
    ];
    return of(parentQuotes).pipe(delay(300));
  }

  getBenefits(): Observable<Benefit[]> {
    const benefits: Benefit[] = [
      { title: 'AI-Powered Personalized Learning' },
      { title: 'Instant Step-by-Step Explanations' },
      { title: 'Adaptive Practice Questions' },
      { title: 'Real-Time Progress Tracking' },
      { title: 'Mock Tests with Detailed Analytics' },
      { title: '24/7 Virtual Tutor Support' }
    ];
    return of(benefits).pipe(delay(300));
  }

  getHowItWorks(): Observable<HowItWorksStep[]> {
    const steps: HowItWorksStep[] = [
      {
        title: '1. Take Your Level Assessment',
        description: 'Our AI evaluates your current knowledge across Algebra, Geometry, and SAT topics to create your personalized learning path.'
      },
      {
        title: '2. Follow Your Custom Study Plan',
        description: 'Work through lessons and practice questions tailored to your learning style and pace, with real-time adjustments based on your progress.'
      },
      {
        title: '3. Track Your Improvement',
        description: 'Monitor your scores, see detailed analytics, and watch your confidence grow as you master each concept with our comprehensive dashboard.'
      }
    ];
    return of(steps).pipe(delay(300));
  }

  getSubjects(): Observable<Subject[]> {
    const subjects: Subject[] = [
      {
        id: '1',
        name: 'Algebra',
        description: 'Master linear equations, polynomials, and algebraic thinking',
        color: 'blue',
        icon: 'calculator'
      },
      {
        id: '2',
        name: 'Geometry',
        description: 'Explore shapes, proofs, and spatial reasoning',
        color: 'green',
        icon: 'triangle'
      },
      {
        id: '3',
        name: 'SAT Prep',
        description: 'Comprehensive preparation for SAT Math sections',
        color: 'purple',
        icon: 'award'
      }
    ];
    return of(subjects).pipe(delay(300));
  }

  getCourses(): Observable<Course[]> {
    const courses: Course[] = [
      {
        id: '1',
        subjectId: '1',
        title: 'Linear Functions Mastery',
        description: 'Complete guide to linear equations and functions',
        difficulty: 'medium',
        estimatedTime: 120,
        lessonsCount: 12,
        completedLessons: 8,
        isCompleted: false
      },
      {
        id: '2',
        subjectId: '2',
        title: 'Triangle Theorems',
        description: 'Master triangle properties and proof techniques',
        difficulty: 'hard',
        estimatedTime: 90,
        lessonsCount: 10,
        completedLessons: 10,
        isCompleted: true
      },
      {
        id: '3',
        subjectId: '3',
        title: 'SAT Math Foundations',
        description: 'Essential concepts for SAT success',
        difficulty: 'easy',
        estimatedTime: 200,
        lessonsCount: 20,
        completedLessons: 9,
        isCompleted: false
      }
    ];
    return of(courses).pipe(delay(300));
  }

  getAchievements(): Observable<Achievement[]> {
    const achievements: Achievement[] = [
      {
        id: '1',
        title: 'First Steps',
        description: 'Completed your first lesson',
        icon: '🎯',
        rarity: 'common',
        unlockedAt: new Date('2024-01-15')
      },
      {
        id: '2',
        title: 'Problem Solver',
        description: 'Solved 100 practice problems',
        icon: '🧩',
        rarity: 'rare',
        unlockedAt: new Date('2024-01-20')
      },
      {
        id: '3',
        title: 'Speed Demon',
        description: 'Completed a quiz in under 2 minutes',
        icon: '⚡',
        rarity: 'epic'
      },
      {
        id: '4',
        title: 'Master Scholar',
        description: 'Achieved 100% in advanced topics',
        icon: '👑',
        rarity: 'legendary'
      }
    ];
    return of(achievements).pipe(delay(300));
  }

  // Authentication methods
  login(email: string, password: string): Observable<{ success: boolean; user?: User; error?: string }> {
    // Mock login
    if (email && password) {
      const user: User = {
        id: 'user-' + Date.now(),
        email,
        firstName: 'John',
        lastName: 'Doe',
        createdAt: new Date(),
        updatedAt: new Date()
      };
      this.setCurrentUser(user);
      return of({ success: true, user }).pipe(delay(1000));
    }
    return of({ success: false, error: 'Invalid credentials' }).pipe(delay(1000));
  }

  signup(userData: any): Observable<{ success: boolean; user?: User; error?: string }> {
    // Mock signup
    const user: User = {
      id: 'user-' + Date.now(),
      email: userData.email,
      firstName: userData.firstName,
      lastName: userData.lastName,
      createdAt: new Date(),
      updatedAt: new Date()
    };
    this.setCurrentUser(user);
    return of({ success: true, user }).pipe(delay(1000));
  }

  logout(): Observable<boolean> {
    this.setCurrentUser(null);
    return of(true).pipe(delay(500));
  }
}