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
    <div class="min-h-screen bg-gray-50 p-8">
      <div class="max-w-6xl mx-auto">
        <h1 class="text-3xl font-bold text-gray-900 mb-8">Courses</h1>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <app-card *ngFor="let course of courses" class="p-6">
            <app-card-header>
              <app-card-title>{{ course.title }}</app-card-title>
            </app-card-header>
            <app-card-content>
              <p class="text-gray-600 mb-4">{{ course.description }}</p>
              <app-button routerLink="/course/{{ course.id }}" class="w-full">Start Course</app-button>
            </app-card-content>
          </app-card>
        </div>
      </div>
    </div>
  `
})
export class CoursesComponent {
  courses = [
    { id: 1, title: 'Linear Functions', description: 'Master linear equations and functions' },
    { id: 2, title: 'Triangle Theorems', description: 'Geometry proofs and theorems' },
    { id: 3, title: 'SAT Math Prep', description: 'Comprehensive SAT preparation' }
  ];
}