import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ButtonComponent } from '@components/ui/button.component';
import { CardComponent, CardContentComponent, CardHeaderComponent, CardTitleComponent } from '@components/ui/card.component';
import { BadgeComponent } from '@components/ui/badge.component';

@Component({
  selector: 'app-lectures',
  standalone: true,
  imports: [CommonModule, RouterModule, ButtonComponent, CardComponent, CardContentComponent, CardHeaderComponent, CardTitleComponent, BadgeComponent],
  template: `
    <div class="min-h-screen bg-gray-50">
      <!-- Navigation -->
      <nav class="bg-white shadow-sm border-b">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="flex justify-between h-16">
            <div class="flex items-center">
              <h1 class="text-xl font-semibold text-gray-900">AcePrep Lectures</h1>
            </div>
            <div class="flex items-center space-x-4">
              <a routerLink="/dashboard">
                <app-button variant="ghost">Dashboard</app-button>
              </a>
              <a routerLink="/courses">
                <app-button variant="ghost">Courses</app-button>
              </a>
              <a routerLink="/practice">
                <app-button variant="ghost">Practice</app-button>
              </a>
            </div>
          </div>
        </div>
      </nav>

      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div class="mb-8">
          <h2 class="text-3xl font-bold text-gray-900 mb-2">Video Lectures</h2>
          <p class="text-lg text-gray-600">Comprehensive learning materials for Algebra, Geometry, and SAT Prep</p>
        </div>

        <!-- Subject Categories -->
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          <app-card>
            <app-card-header>
              <app-card-title class="text-2xl text-edu-blue">Algebra</app-card-title>
            </app-card-header>
            <app-card-content>
              <div class="space-y-4">
                <div *ngFor="let lecture of algebraLectures" class="border-l-4 border-edu-blue pl-4">
                  <h4 class="font-semibold text-gray-900">{{ lecture.title }}</h4>
                  <p class="text-sm text-gray-600">{{ lecture.duration }} • {{ lecture.difficulty }}</p>
                  <app-button size="sm" variant="secondary" class="mt-2" routerLink="/lesson/{{ lecture.id }}">
                    Watch Now
                  </app-button>
                </div>
              </div>
            </app-card-content>
          </app-card>

          <app-card>
            <app-card-header>
              <app-card-title class="text-2xl text-edu-green">Geometry</app-card-title>
            </app-card-header>
            <app-card-content>
              <div class="space-y-4">
                <div *ngFor="let lecture of geometryLectures" class="border-l-4 border-edu-green pl-4">
                  <h4 class="font-semibold text-gray-900">{{ lecture.title }}</h4>
                  <p class="text-sm text-gray-600">{{ lecture.duration }} • {{ lecture.difficulty }}</p>
                  <app-button size="sm" variant="secondary" class="mt-2" routerLink="/lesson/{{ lecture.id }}">
                    Watch Now
                  </app-button>
                </div>
              </div>
            </app-card-content>
          </app-card>

          <app-card>
            <app-card-header>
              <app-card-title class="text-2xl text-purple-600">SAT Prep</app-card-title>
            </app-card-header>
            <app-card-content>
              <div class="space-y-4">
                <div *ngFor="let lecture of satLectures" class="border-l-4 border-purple-600 pl-4">
                  <h4 class="font-semibold text-gray-900">{{ lecture.title }}</h4>
                  <p class="text-sm text-gray-600">{{ lecture.duration }} • {{ lecture.difficulty }}</p>
                  <app-button size="sm" variant="secondary" class="mt-2" routerLink="/lesson/{{ lecture.id }}">
                    Watch Now
                  </app-button>
                </div>
              </div>
            </app-card-content>
          </app-card>
        </div>

        <!-- Recent Lectures -->
        <app-card>
          <app-card-header>
            <app-card-title>Continue Watching</app-card-title>
          </app-card-header>
          <app-card-content>
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div *ngFor="let recent of recentLectures" class="border rounded-lg p-4">
                <div class="aspect-video bg-gray-200 rounded mb-3 flex items-center justify-center">
                  <span class="text-gray-500">▶️ Video</span>
                </div>
                <h4 class="font-semibold">{{ recent.title }}</h4>
                <p class="text-sm text-gray-600 mb-2">{{ recent.subject }}</p>
                <div class="w-full bg-gray-200 rounded-full h-2 mb-3">
                  <div class="bg-edu-blue h-2 rounded-full" [style.width.%]="recent.progress"></div>
                </div>
                <p class="text-xs text-gray-500">{{ recent.progress }}% complete</p>
              </div>
            </div>
          </app-card-content>
        </app-card>
      </div>
    </div>
  `
})
export class LecturesComponent {
  algebraLectures = [
    { id: 1, title: 'Linear Equations Basics', duration: '15 min', difficulty: 'Beginner' },
    { id: 2, title: 'Systems of Equations', duration: '22 min', difficulty: 'Intermediate' },
    { id: 3, title: 'Quadratic Functions', duration: '28 min', difficulty: 'Advanced' },
    { id: 4, title: 'Polynomial Operations', duration: '18 min', difficulty: 'Intermediate' }
  ];

  geometryLectures = [
    { id: 5, title: 'Triangle Properties', duration: '20 min', difficulty: 'Beginner' },
    { id: 6, title: 'Pythagorean Theorem', duration: '16 min', difficulty: 'Beginner' },
    { id: 7, title: 'Circle Geometry', duration: '25 min', difficulty: 'Intermediate' },
    { id: 8, title: 'Volume & Surface Area', duration: '30 min', difficulty: 'Advanced' }
  ];

  satLectures = [
    { id: 9, title: 'SAT Math Strategy', duration: '12 min', difficulty: 'All Levels' },
    { id: 10, title: 'Time Management Tips', duration: '10 min', difficulty: 'All Levels' },
    { id: 11, title: 'Calculator vs No-Calculator', duration: '18 min', difficulty: 'Intermediate' },
    { id: 12, title: 'Common SAT Mistakes', duration: '14 min', difficulty: 'All Levels' }
  ];

  recentLectures = [
    { title: 'Systems of Equations', subject: 'Algebra', progress: 75 },
    { title: 'Triangle Properties', subject: 'Geometry', progress: 45 },
    { title: 'SAT Math Strategy', subject: 'SAT Prep', progress: 90 }
  ];
}