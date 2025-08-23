import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ButtonComponent } from '@components/ui/button.component';

@Component({
  selector: 'app-mock-tests',
  standalone: true,
  imports: [CommonModule, RouterModule, ButtonComponent],
  template: `
    <div class="min-h-screen bg-gray-50 p-8">
      <div class="max-w-4xl mx-auto">
        <h1 class="text-3xl font-bold text-gray-900 mb-8">Mock Tests</h1>
        <p class="text-gray-600 mb-6">Take a practice test to get a personalized study plan.</p>
        <app-button>Start Mock Test</app-button>
      </div>
    </div>
  `
})
export class MockTestsComponent {}