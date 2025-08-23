import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/landing/landing.component').then(m => m.LandingComponent)
  },
  {
    path: 'dashboard',
    loadComponent: () => import('./pages/dashboard/dashboard.component').then(m => m.DashboardComponent)
  },
  {
    path: 'home',
    loadComponent: () => import('./pages/home/home.component').then(m => m.HomeComponent)
  },
  {
    path: 'courses',
    loadComponent: () => import('./pages/courses/courses.component').then(m => m.CoursesComponent)
  },
  {
    path: 'course/:id',
    loadComponent: () => import('./pages/course-detail/course-detail.component').then(m => m.CourseDetailComponent)
  },
  {
    path: 'lectures',
    loadComponent: () => import('./pages/lectures/lectures.component').then(m => m.LecturesComponent)
  },
  {
    path: 'lesson/:id',
    loadComponent: () => import('./pages/lesson/lesson.component').then(m => m.LessonComponent)
  },
  {
    path: 'practice',
    loadComponent: () => import('./pages/practice/practice.component').then(m => m.PracticeComponent)
  },
  {
    path: 'quiz/:id',
    loadComponent: () => import('./pages/quiz/quiz.component').then(m => m.QuizComponent)
  },
  {
    path: 'mock-tests',
    loadComponent: () => import('./pages/mock-tests/mock-tests.component').then(m => m.MockTestsComponent)
  },
  {
    path: 'profile',
    loadComponent: () => import('./pages/profile/profile.component').then(m => m.ProfileComponent)
  },
  {
    path: 'login',
    loadComponent: () => import('./pages/login/login.component').then(m => m.LoginComponent)
  },
  {
    path: 'signup',
    loadComponent: () => import('./pages/signup/signup.component').then(m => m.SignupComponent)
  },
  {
    path: 'teacher/dashboard',
    loadComponent: () => import('./pages/teacher-dashboard/teacher-dashboard.component').then(m => m.TeacherDashboardComponent)
  },
  {
    path: 'teacher/classes',
    loadComponent: () => import('./pages/teacher-classes/teacher-classes.component').then(m => m.TeacherClassesComponent)
  },
  {
    path: 'teacher/assignments',
    loadComponent: () => import('./pages/teacher-assignments/teacher-assignments.component').then(m => m.TeacherAssignmentsComponent)
  },
  {
    path: '**',
    loadComponent: () => import('./pages/not-found/not-found.component').then(m => m.NotFoundComponent)
  }
];