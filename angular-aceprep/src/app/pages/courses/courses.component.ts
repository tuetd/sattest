import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ButtonComponent } from '@components/ui/button.component';
import { CardComponent, CardContentComponent, CardHeaderComponent, CardTitleComponent } from '@components/ui/card.component';

@Component({
  selector: 'app-courses',
  standalone: true,
  imports: [CommonModule, RouterModule, ButtonComponent, CardComponent, CardContentComponent, CardHeaderComponent, CardTitleComponent],
  template: `
    <div class="min-h-screen bg-gray-50">
      <!-- Navigation -->
      <nav class="bg-white shadow-sm border-b">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="flex justify-between h-16">
            <div class="flex items-center">
              <h1 class="text-xl font-semibold text-gray-900">AcePrep Courses</h1>
            </div>
            <div class="flex items-center space-x-4">
              <a routerLink="/dashboard">
                <app-button variant="ghost">Dashboard</app-button>
              </a>
              <a routerLink="/home">
                <app-button variant="ghost">Home</app-button>
              </a>
              <a routerLink="/lectures">
                <app-button variant="ghost">Lectures</app-button>
              </a>
              <a routerLink="/practice">
                <app-button variant="ghost">Practice</app-button>
              </a>
              <a routerLink="/profile">
                <app-button>Profile</app-button>
              </a>
            </div>
          </div>
        </div>
      </nav>

      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div class="mb-8">
          <h2 class="text-3xl font-bold text-gray-900 mb-2">Available Courses</h2>
          <p class="text-lg text-gray-600">Choose your learning path in Algebra, Geometry, and SAT Prep</p>
        </div>
        
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <app-card *ngFor="let course of courses" class="hover:shadow-lg transition-shadow">
            <app-card-header class="pb-4">
              <div class="w-full h-32 bg-gradient-to-br rounded-lg mb-4 flex items-center justify-center text-white text-4xl"
                   [class]="course.gradient">
                {{ course.icon }}
              </div>
              <app-card-title class="text-xl">{{ course.title }}</app-card-title>
            </app-card-header>
            <app-card-content>
              <p class="text-gray-600 mb-4">{{ course.description }}</p>
              <div class="flex items-center justify-between text-sm text-gray-500 mb-4">
                <span>{{ course.lessons }} lessons</span>
                <span>{{ course.duration }}</span>
                <span>{{ course.level }}</span>
              </div>
              <div class="w-full bg-gray-200 rounded-full h-2 mb-4">
                <div class="h-2 rounded-full transition-all duration-300" 
                     [class]="course.progressColor" 
                     [style.width.%]="course.progress"></div>
              </div>
              <p class="text-xs text-gray-500 mb-4">{{ course.progress }}% complete</p>
              <app-button routerLink="/course/{{ course.id }}" class="w-full">
                {{ course.progress > 0 ? 'Continue Course' : 'Start Course' }}
              </app-button>
            </app-card-content>
          </app-card>
        </div>
      </div>
    </div>
  `
})
export class CoursesComponent {
  courses = [
    { 
      id: 1, 
      title: 'Linear Functions', 
      description: 'Master linear equations, graphing, and real-world applications',
      lessons: 12,
      duration: '4 hours',
      level: 'Intermediate',
      progress: 72,
      icon: '📈',
      gradient: 'from-blue-500 to-blue-600',
      progressColor: 'bg-blue-500'
    },
    { 
      id: 2, 
      title: 'Triangle Theorems', 
      description: 'Explore geometry proofs and triangle relationships',
      lessons: 15,
      duration: '5.5 hours',
      level: 'Advanced',
      progress: 85,
      icon: '📐',
      gradient: 'from-green-500 to-green-600',
      progressColor: 'bg-green-500'
    },
    { 
      id: 3, 
      title: 'SAT Math Prep', 
      description: 'Comprehensive preparation for SAT mathematics section',
      lessons: 20,
      duration: '8 hours',
      level: 'All Levels',
      progress: 45,
      icon: '🎯',
      gradient: 'from-purple-500 to-purple-600',
      progressColor: 'bg-purple-500'
    }
  ];
}