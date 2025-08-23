import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, ActivatedRoute } from '@angular/router';
import { ButtonComponent } from '@components/ui/button.component';
import { CardComponent, CardContentComponent, CardHeaderComponent, CardTitleComponent } from '@components/ui/card.component';
import { BadgeComponent } from '@components/ui/badge.component';

@Component({
  selector: 'app-course-detail',
  standalone: true,
  imports: [CommonModule, RouterModule, ButtonComponent, CardComponent, CardContentComponent, CardHeaderComponent, CardTitleComponent, BadgeComponent],
  template: `
    <div class="min-h-screen bg-gray-50">
      <!-- Navigation -->
      <nav class="bg-white shadow-sm border-b">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="flex justify-between h-16">
            <div class="flex items-center">
              <h1 class="text-xl font-semibold text-gray-900">{{ course?.title || 'Course Details' }}</h1>
            </div>
            <div class="flex items-center space-x-4">
              <a routerLink="/dashboard">
                <app-button variant="ghost">Dashboard</app-button>
              </a>
              <a routerLink="/courses">
                <app-button variant="ghost">Back to Courses</app-button>
              </a>
            </div>
          </div>
        </div>
      </nav>

      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8" *ngIf="course">
        <!-- Course Header -->
        <div class="mb-8">
          <app-badge [class]="course.badgeClass" class="mb-4">{{ course.level }}</app-badge>
          <h2 class="text-4xl font-bold text-gray-900 mb-4">{{ course.title }}</h2>
          <p class="text-xl text-gray-600 mb-6">{{ course.description }}</p>
          
          <!-- Course Stats -->
          <div class="flex items-center space-x-8 text-sm text-gray-600">
            <div class="flex items-center">
              <span class="font-semibold">{{ course.totalLessons }}</span> lessons
            </div>
            <div class="flex items-center">
              <span class="font-semibold">{{ course.duration }}</span> total
            </div>
            <div class="flex items-center">
              <span class="font-semibold">{{ course.completionRate }}%</span> completion rate
            </div>
          </div>
        </div>

        <!-- Progress Overview -->
        <app-card class="mb-8">
          <app-card-header>
            <app-card-title>Your Progress</app-card-title>
          </app-card-header>
          <app-card-content>
            <div class="mb-4">
              <div class="flex justify-between text-sm mb-1">
                <span>Course Progress</span>
                <span>{{ course.userProgress }}%</span>
              </div>
              <div class="w-full bg-gray-200 rounded-full h-3">
                <div class="bg-edu-blue h-3 rounded-full transition-all duration-300" [style.width.%]="course.userProgress"></div>
              </div>
            </div>
            <div class="grid grid-cols-3 gap-4 text-center">
              <div>
                <div class="text-2xl font-bold text-edu-blue">{{ course.completedLessons }}</div>
                <div class="text-sm text-gray-600">Completed</div>
              </div>
              <div>
                <div class="text-2xl font-bold text-orange-500">{{ course.inProgressLessons }}</div>
                <div class="text-sm text-gray-600">In Progress</div>
              </div>
              <div>
                <div class="text-2xl font-bold text-gray-400">{{ course.remainingLessons }}</div>
                <div class="text-sm text-gray-600">Remaining</div>
              </div>
            </div>
          </app-card-content>
        </app-card>

        <!-- Course Modules -->
        <div class="space-y-6">
          <div *ngFor="let module of course.modules; let i = index">
            <app-card>
              <app-card-header>
                <app-card-title class="flex items-center justify-between">
                  <span>Module {{ i + 1 }}: {{ module.title }}</span>
                  <app-badge 
                    [variant]="module.status === 'completed' ? 'default' : module.status === 'in-progress' ? 'secondary' : 'outline'"
                    [class]="getModuleStatusClass(module.status)">
                    {{ module.status }}
                  </app-badge>
                </app-card-title>
              </app-card-header>
              <app-card-content>
                <p class="text-gray-600 mb-4">{{ module.description }}</p>
                
                <!-- Lessons in Module -->
                <div class="space-y-3">
                  <div *ngFor="let lesson of module.lessons" class="flex items-center justify-between p-3 border rounded-lg">
                    <div class="flex items-center space-x-3">
                      <div class="w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold"
                           [class]="getLessonStatusClass(lesson.status)">
                        <span *ngIf="lesson.status === 'completed'">✓</span>
                        <span *ngIf="lesson.status === 'in-progress'">▶</span>
                        <span *ngIf="lesson.status === 'locked'">🔒</span>
                      </div>
                      <div>
                        <h4 class="font-medium">{{ lesson.title }}</h4>
                        <p class="text-sm text-gray-600">{{ lesson.duration }} • {{ lesson.type }}</p>
                      </div>
                    </div>
                    <div class="flex items-center space-x-2">
                      <app-button 
                        size="sm" 
                        [variant]="lesson.status === 'locked' ? 'outline' : 'default'"
                        [disabled]="lesson.status === 'locked'"
                        routerLink="/lesson/{{ lesson.id }}">
                        {{ lesson.status === 'completed' ? 'Review' : lesson.status === 'in-progress' ? 'Continue' : 'Start' }}
                      </app-button>
                    </div>
                  </div>
                </div>
              </app-card-content>
            </app-card>
          </div>
        </div>
      </div>
    </div>
  `
})
export class CourseDetailComponent implements OnInit {
  course: any;

  constructor(private route: ActivatedRoute) {}

  ngOnInit() {
    const courseId = this.route.snapshot.paramMap.get('id');
    this.loadCourse(courseId);
  }

  loadCourse(id: string | null) {
    // Mock course data based on ID
    const courses = {
      '1': {
        id: 1,
        title: 'Linear Functions',
        description: 'Master linear equations, graphing, and real-world applications',
        level: 'Intermediate',
        badgeClass: 'bg-blue-100 text-blue-800',
        totalLessons: 12,
        duration: '4 hours',
        completionRate: 89,
        userProgress: 72,
        completedLessons: 8,
        inProgressLessons: 1,
        remainingLessons: 3,
        modules: [
          {
            title: 'Linear Equations Basics',
            description: 'Learn the fundamentals of linear equations and solving techniques',
            status: 'completed',
            lessons: [
              { id: 1, title: 'Introduction to Linear Equations', duration: '15 min', type: 'Video', status: 'completed' },
              { id: 2, title: 'Solving Basic Linear Equations', duration: '20 min', type: 'Interactive', status: 'completed' },
              { id: 3, title: 'Practice Problems Set 1', duration: '25 min', type: 'Practice', status: 'completed' }
            ]
          },
          {
            title: 'Graphing Linear Functions',
            description: 'Understand how to graph linear functions and interpret graphs',
            status: 'in-progress',
            lessons: [
              { id: 4, title: 'Slope and Y-Intercept', duration: '18 min', type: 'Video', status: 'completed' },
              { id: 5, title: 'Graphing Lines', duration: '22 min', type: 'Interactive', status: 'in-progress' },
              { id: 6, title: 'Practice Problems Set 2', duration: '30 min', type: 'Practice', status: 'locked' }
            ]
          },
          {
            title: 'Applications and Word Problems',
            description: 'Apply linear functions to solve real-world problems',
            status: 'locked',
            lessons: [
              { id: 7, title: 'Real-World Applications', duration: '25 min', type: 'Video', status: 'locked' },
              { id: 8, title: 'Word Problems Strategy', duration: '20 min', type: 'Interactive', status: 'locked' },
              { id: 9, title: 'Final Assessment', duration: '35 min', type: 'Quiz', status: 'locked' }
            ]
          }
        ]
      },
      '2': {
        id: 2,
        title: 'Triangle Theorems',
        description: 'Explore geometry proofs and triangle relationships',
        level: 'Advanced',
        badgeClass: 'bg-green-100 text-green-800',
        totalLessons: 15,
        duration: '5.5 hours',
        completionRate: 85,
        userProgress: 85,
        completedLessons: 12,
        inProgressLessons: 1,
        remainingLessons: 2,
        modules: [
          {
            title: 'Triangle Basics',
            description: 'Learn fundamental triangle properties and classifications',
            status: 'completed',
            lessons: [
              { id: 10, title: 'Types of Triangles', duration: '12 min', type: 'Video', status: 'completed' },
              { id: 11, title: 'Triangle Angle Sum', duration: '15 min', type: 'Interactive', status: 'completed' },
              { id: 12, title: 'Practice Set 1', duration: '20 min', type: 'Practice', status: 'completed' }
            ]
          }
        ]
      },
      '3': {
        id: 3,
        title: 'SAT Math Prep',
        description: 'Comprehensive preparation for SAT mathematics section',
        level: 'All Levels',
        badgeClass: 'bg-purple-100 text-purple-800',
        totalLessons: 20,
        duration: '8 hours',
        completionRate: 78,
        userProgress: 45,
        completedLessons: 9,
        inProgressLessons: 2,
        remainingLessons: 9,
        modules: [
          {
            title: 'SAT Math Overview',
            description: 'Understanding the SAT math format and strategy',
            status: 'completed',
            lessons: [
              { id: 20, title: 'SAT Math Format', duration: '10 min', type: 'Video', status: 'completed' },
              { id: 21, title: 'Calculator vs No-Calculator', duration: '15 min', type: 'Interactive', status: 'completed' },
              { id: 22, title: 'Time Management', duration: '12 min', type: 'Video', status: 'completed' }
            ]
          }
        ]
      }
    };

    this.course = courses[id as keyof typeof courses] || courses['1'];
  }

  getModuleStatusClass(status: string): string {
    switch (status) {
      case 'completed': return 'bg-green-100 text-green-800';
      case 'in-progress': return 'bg-blue-100 text-blue-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  }

  getLessonStatusClass(status: string): string {
    switch (status) {
      case 'completed': return 'bg-green-500 text-white';
      case 'in-progress': return 'bg-blue-500 text-white';
      default: return 'bg-gray-300 text-gray-500';
    }
  }
}