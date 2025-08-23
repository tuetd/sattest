import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ButtonComponent } from '@components/ui/button.component';

@Component({
  selector: 'app-lectures',
  standalone: true,
  imports: [CommonModule, RouterModule, ButtonComponent],
  template: `
    <div class="min-h-screen bg-gray-50 p-8">
      <div class="max-w-4xl mx-auto">
        <h1 class="text-3xl font-bold text-gray-900 mb-8">Lectures</h1>
        <p class="text-gray-600">Lecture content will be displayed here.</p>
      </div>
    </div>
  `
})
export class LecturesComponent {}