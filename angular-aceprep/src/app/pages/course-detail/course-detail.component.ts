import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ButtonComponent } from '@components/ui/button.component';

@Component({
  selector: 'app-course-detail',
  standalone: true,
  imports: [CommonModule, RouterModule, ButtonComponent],
  template: `
    <div class="min-h-screen bg-gray-50 p-8">
      <div class="max-w-4xl mx-auto">
        <h1 class="text-3xl font-bold text-gray-900 mb-8">Course Details</h1>
        <p class="text-gray-600">Course content will be displayed here.</p>
        <app-button routerLink="/courses" variant="secondary" class="mt-4">Back to Courses</app-button>
      </div>
    </div>
  `
})
export class CourseDetailComponent {}