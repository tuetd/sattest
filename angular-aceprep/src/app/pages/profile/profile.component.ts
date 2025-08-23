import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ButtonComponent } from '@components/ui/button.component';
import { CardComponent, CardContentComponent, CardHeaderComponent, CardTitleComponent } from '@components/ui/card.component';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, RouterModule, ButtonComponent, CardComponent, CardContentComponent, CardHeaderComponent, CardTitleComponent],
  template: `
    <div class="min-h-screen bg-gray-50 p-8">
      <div class="max-w-4xl mx-auto">
        <h1 class="text-3xl font-bold text-gray-900 mb-8">Profile</h1>
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <app-card>
            <app-card-header>
              <app-card-title>Personal Information</app-card-title>
            </app-card-header>
            <app-card-content>
              <div class="space-y-4">
                <div>
                  <label class="block text-sm font-medium text-gray-700">Name</label>
                  <p class="text-gray-900">Demo Student</p>
                </div>
                <div>
                  <label class="block text-sm font-medium text-gray-700">Email</label>
                  <p class="text-gray-900">demo@aceprep.com</p>
                </div>
                <div>
                  <label class="block text-sm font-medium text-gray-700">Grade</label>
                  <p class="text-gray-900">11th Grade</p>
                </div>
                <app-button variant="secondary">Edit Profile</app-button>
              </div>
            </app-card-content>
          </app-card>
          
          <app-card>
            <app-card-header>
              <app-card-title>Study Statistics</app-card-title>
            </app-card-header>
            <app-card-content>
              <div class="space-y-4">
                <div class="flex justify-between">
                  <span>Total Study Time</span>
                  <span class="font-semibold">42 hours</span>
                </div>
                <div class="flex justify-between">
                  <span>Problems Solved</span>
                  <span class="font-semibold">1,247</span>
                </div>
                <div class="flex justify-between">
                  <span>Current Streak</span>
                  <span class="font-semibold">7 days</span>
                </div>
                <div class="flex justify-between">
                  <span>Average Accuracy</span>
                  <span class="font-semibold">85%</span>
                </div>
              </div>
            </app-card-content>
          </app-card>
        </div>
      </div>
    </div>
  `
})
export class ProfileComponent {}