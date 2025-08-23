import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-teacher-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="min-h-screen bg-gray-50 p-8">
      <div class="max-w-6xl mx-auto">
        <h1 class="text-3xl font-bold text-gray-900 mb-8">Teacher Dashboard</h1>
        <p class="text-gray-600">Teacher dashboard content will be displayed here.</p>
      </div>
    </div>
  `
})
export class TeacherDashboardComponent {}