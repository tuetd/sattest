import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ButtonComponent } from '@components/ui/button.component';
import { CardComponent, CardContentComponent, CardHeaderComponent, CardTitleComponent } from '@components/ui/card.component';
import { BadgeComponent } from '@components/ui/badge.component';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, RouterModule, ButtonComponent, CardComponent, CardContentComponent, CardHeaderComponent, CardTitleComponent, BadgeComponent],
  template: `
    <div class="min-h-screen bg-gray-50">
      <!-- Navigation -->
      <nav class="bg-white shadow-sm border-b">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="flex justify-between h-16">
            <div class="flex items-center">
              <h1 class="text-xl font-semibold text-gray-900">AcePrep Profile</h1>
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
              <a routerLink="/mock-tests">
                <app-button>Mock Tests</app-button>
              </a>
            </div>
          </div>
        </div>
      </nav>

      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <!-- Profile Header -->
        <div class="mb-8">
          <h2 class="text-3xl font-bold text-gray-900 mb-2">Your Profile</h2>
          <p class="text-lg text-gray-600">Manage your account settings and view your learning progress</p>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <!-- Personal Information -->
          <div class="lg:col-span-2 space-y-6">
            <app-card>
              <app-card-header>
                <app-card-title>Personal Information</app-card-title>
              </app-card-header>
              <app-card-content>
                <div class="flex items-center space-x-6 mb-6">
                  <div class="w-20 h-20 bg-gradient-to-br from-blue-500 to-green-500 rounded-full flex items-center justify-center text-white text-2xl font-bold">
                    DS
                  </div>
                  <div>
                    <h3 class="text-xl font-semibold">Demo Student</h3>
                    <p class="text-gray-600">11th Grade • Member since 2024</p>
                  </div>
                </div>
                
                <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                    <input type="text" value="Demo Student" class="w-full px-3 py-2 border border-gray-300 rounded-md">
                  </div>
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">Email</label>
                    <input type="email" value="demo@aceprep.com" class="w-full px-3 py-2 border border-gray-300 rounded-md">
                  </div>
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">Grade Level</label>
                    <select class="w-full px-3 py-2 border border-gray-300 rounded-md">
                      <option>9th Grade</option>
                      <option>10th Grade</option>
                      <option selected>11th Grade</option>
                      <option>12th Grade</option>
                    </select>
                  </div>
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">Target SAT Score</label>
                    <input type="number" value="1500" class="w-full px-3 py-2 border border-gray-300 rounded-md">
                  </div>
                </div>
                
                <div class="mt-6 flex space-x-3">
                  <app-button>Save Changes</app-button>
                  <app-button variant="outline">Cancel</app-button>
                </div>
              </app-card-content>
            </app-card>

            <!-- Study Statistics -->
            <app-card>
              <app-card-header>
                <app-card-title>Study Statistics</app-card-title>
              </app-card-header>
              <app-card-content>
                <div class="grid grid-cols-2 md:grid-cols-4 gap-6">
                  <div class="text-center">
                    <div class="text-3xl font-bold text-blue-600 mb-1">42</div>
                    <div class="text-sm text-gray-600">Study Hours</div>
                  </div>
                  <div class="text-center">
                    <div class="text-3xl font-bold text-green-600 mb-1">1,247</div>
                    <div class="text-sm text-gray-600">Problems Solved</div>
                  </div>
                  <div class="text-center">
                    <div class="text-3xl font-bold text-purple-600 mb-1">7</div>
                    <div class="text-sm text-gray-600">Day Streak</div>
                  </div>
                  <div class="text-center">
                    <div class="text-3xl font-bold text-orange-600 mb-1">85%</div>
                    <div class="text-sm text-gray-600">Accuracy</div>
                  </div>
                </div>
              </app-card-content>
            </app-card>

            <!-- Achievement History -->
            <app-card>
              <app-card-header>
                <app-card-title>Recent Achievements</app-card-title>
              </app-card-header>
              <app-card-content>
                <div class="space-y-4">
                  <div *ngFor="let achievement of achievements" class="flex items-center space-x-4 p-3 border rounded-lg">
                    <div class="text-3xl">{{ achievement.icon }}</div>
                    <div class="flex-1">
                      <h4 class="font-semibold">{{ achievement.title }}</h4>
                      <p class="text-sm text-gray-600">{{ achievement.description }}</p>
                      <p class="text-xs text-gray-500">{{ achievement.date }}</p>
                    </div>
                    <app-badge [class]="getRarityClass(achievement.rarity)">
                      {{ achievement.rarity }}
                    </app-badge>
                  </div>
                </div>
              </app-card-content>
            </app-card>
          </div>

          <!-- Sidebar -->
          <div class="space-y-6">
            <!-- Current Plan -->
            <app-card>
              <app-card-header>
                <app-card-title>Current Plan</app-card-title>
              </app-card-header>
              <app-card-content>
                <div class="text-center">
                  <div class="text-2xl font-bold text-blue-600 mb-2">Free Plan</div>
                  <p class="text-sm text-gray-600 mb-4">Access to basic features</p>
                  <app-button class="w-full mb-3">Upgrade to Premium</app-button>
                  <p class="text-xs text-gray-500">Unlock unlimited practice questions and AI tutoring</p>
                </div>
              </app-card-content>
            </app-card>

            <!-- Study Goals -->
            <app-card>
              <app-card-header>
                <app-card-title>Study Goals</app-card-title>
              </app-card-header>
              <app-card-content>
                <div class="space-y-4">
                  <div>
                    <div class="flex justify-between text-sm mb-1">
                      <span>SAT Target: 1500</span>
                      <span>Current: 1420</span>
                    </div>
                    <div class="w-full bg-gray-200 rounded-full h-2">
                      <div class="bg-blue-500 h-2 rounded-full" style="width: 85%"></div>
                    </div>
                  </div>
                  <div>
                    <div class="flex justify-between text-sm mb-1">
                      <span>Weekly Goal: 10 hours</span>
                      <span>Completed: 8 hours</span>
                    </div>
                    <div class="w-full bg-gray-200 rounded-full h-2">
                      <div class="bg-green-500 h-2 rounded-full" style="width: 80%"></div>
                    </div>
                  </div>
                </div>
              </app-card-content>
            </app-card>

            <!-- Quick Actions -->
            <app-card>
              <app-card-header>
                <app-card-title>Quick Actions</app-card-title>
              </app-card-header>
              <app-card-content>
                <div class="space-y-3">
                  <app-button variant="outline" class="w-full" routerLink="/practice">
                    Continue Practice
                  </app-button>
                  <app-button variant="outline" class="w-full" routerLink="/mock-tests">
                    Take Mock Test
                  </app-button>
                  <app-button variant="outline" class="w-full" routerLink="/courses">
                    Browse Courses
                  </app-button>
                </div>
              </app-card-content>
            </app-card>
          </div>
        </div>
      </div>
    </div>
  `
})
export class ProfileComponent {
  achievements = [
    {
      icon: '🎯',
      title: 'First Steps',
      description: 'Completed your first practice session',
      date: '2 days ago',
      rarity: 'common'
    },
    {
      icon: '🧩',
      title: 'Problem Solver',
      description: 'Solved 100 practice problems',
      date: '1 week ago',
      rarity: 'rare'
    },
    {
      icon: '⚡',
      title: 'Speed Demon',
      description: 'Answered 10 questions in under 5 minutes',
      date: '2 weeks ago',
      rarity: 'epic'
    },
    {
      icon: '🔥',
      title: 'On Fire',
      description: 'Maintained a 7-day study streak',
      date: '3 weeks ago',
      rarity: 'legendary'
    }
  ];

  getRarityClass(rarity: string): string {
    switch (rarity) {
      case 'common': return 'bg-gray-100 text-gray-800';
      case 'rare': return 'bg-blue-100 text-blue-800';
      case 'epic': return 'bg-purple-100 text-purple-800';
      case 'legendary': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  }
}