import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ButtonComponent } from '@components/ui/button.component';

@Component({
  selector: 'app-not-found',
  standalone: true,
  imports: [CommonModule, RouterModule, ButtonComponent],
  template: `
    <div class="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div class="max-w-md w-full text-center">
        <div class="mb-8">
          <h1 class="text-6xl font-bold text-gray-300 mb-4">404</h1>
          <h2 class="text-2xl font-bold text-gray-900 mb-2">Page Not Found</h2>
          <p class="text-gray-600">
            The page you're looking for doesn't exist or has been moved.
          </p>
        </div>
        
        <div class="space-y-4">
          <a routerLink="/">
            <app-button class="w-full bg-blue-600 hover:bg-blue-700 text-white">
              Go Home
            </app-button>
          </a>
          
          <a routerLink="/dashboard">
            <app-button variant="secondary" class="w-full">
              Go to Dashboard
            </app-button>
          </a>
        </div>
      </div>
    </div>
  `,
  styles: []
})
export class NotFoundComponent {}