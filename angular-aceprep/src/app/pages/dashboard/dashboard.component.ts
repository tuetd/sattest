import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Observable } from 'rxjs';

import { DataService } from '@services/data.service';
import { ButtonComponent } from '@components/ui/button.component';
import { CardComponent, CardContentComponent, CardHeaderComponent, CardTitleComponent } from '@components/ui/card.component';
import { BadgeComponent } from '@components/ui/badge.component';
import { User, Achievement, Course } from '@/app/models';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule, 
    RouterModule, 
    ButtonComponent, 
    CardComponent, 
    CardContentComponent, 
    CardHeaderComponent, 
    CardTitleComponent,
    BadgeComponent
  ],
  template: `
    <div class="min-h-screen bg-gray-50">
      <!-- Navigation -->
      <nav class="bg-white shadow-sm border-b">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="flex justify-between h-16">
            <div class="flex items-center">
              <h1 class="text-xl font-semibold text-gray-900">AcePrep Dashboard</h1>
            </div>
            <div class="flex items-center space-x-4">
              <a routerLink="/home">
                <app-button variant="ghost">Home</app-button>
              </a>
              <a routerLink="/courses">
                <app-button variant="ghost">Courses</app-button>
              </a>
              <a routerLink="/lectures">
                <app-button variant="ghost">Lectures</app-button>
              </a>
              <a routerLink="/practice">
                <app-button variant="ghost">Practice</app-button>
              </a>
              <a routerLink="/mock-tests">
                <app-button variant="ghost">Mock Tests</app-button>
              </a>
              <a routerLink="/profile">
                <app-button>Profile</app-button>
              </a>
            </div>
          </div>
        </div>
      </nav>

      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <!-- Welcome Header -->
        <div class="mb-8" *ngIf="currentUser$ | async as user">
          <h2 class="text-3xl font-bold text-gray-900 mb-2">
            Welcome back, {{ user.firstName || 'Student' }}! 👋
          </h2>
          <p class="text-lg text-gray-600">Ready to continue your math journey?</p>
        </div>

        <!-- Progress Summary -->
        <div class="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <app-card class="p-6 text-center">
            <div class="text-3xl font-bold text-edu-blue mb-2">85%</div>
            <div class="text-gray-600">Overall Accuracy</div>
          </app-card>
          
          <app-card class="p-6 text-center">
            <div class="text-3xl font-bold text-edu-green mb-2">1420</div>
            <div class="text-gray-600">Current SAT Score</div>
          </app-card>
          
          <app-card class="p-6 text-center">
            <div class="text-3xl font-bold text-purple-600 mb-2">12</div>
            <div class="text-gray-600">Topics Mastered</div>
          </app-card>
          
          <app-card class="p-6 text-center">
            <div class="text-3xl font-bold text-orange-500 mb-2">7</div>
            <div class="text-gray-600">Study Streak</div>
          </app-card>
        </div>

        <!-- Goal Progress -->
        <app-card class="mb-8">
          <app-card-header>
            <app-card-title>Goal Progress</app-card-title>
          </app-card-header>
          <app-card-content>
            <div class="mb-4">
              <div class="flex justify-between items-center mb-2">
                <span class="text-sm font-medium text-gray-700">Target SAT Score: 1500</span>
                <span class="text-sm text-gray-500">4 months remaining</span>
              </div>
              <div class="w-full bg-gray-200 rounded-full h-3">
                <div class="bg-edu-blue h-3 rounded-full" style="width: 75%"></div>
              </div>
              <div class="text-xs text-gray-500 mt-1">75% complete</div>
            </div>
            
            <div class="grid grid-cols-3 gap-4 text-center">
              <div>
                <div class="text-lg font-semibold text-gray-900">72%</div>
                <div class="text-sm text-gray-600">Algebra</div>
              </div>
              <div>
                <div class="text-lg font-semibold text-gray-900">85%</div>
                <div class="text-sm text-gray-600">Geometry</div>
              </div>
              <div>
                <div class="text-lg font-semibold text-gray-900">45%</div>
                <div class="text-sm text-gray-600">SAT Prep</div>
              </div>
            </div>
          </app-card-content>
        </app-card>

        <!-- Quick Actions -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <app-card class="p-6 text-center">
            <h3 class="text-lg font-semibold mb-4">Take a Mock Test</h3>
            <p class="text-gray-600 mb-4">Get a personalized study plan</p>
            <a routerLink="/mock-tests">
              <app-button class="w-full">Start Test</app-button>
            </a>
          </app-card>
          
          <app-card class="p-6 text-center">
            <h3 class="text-lg font-semibold mb-4">Continue Practice</h3>
            <p class="text-gray-600 mb-4">Work on algebra problems</p>
            <a routerLink="/practice">
              <app-button variant="secondary" class="w-full">Practice Now</app-button>
            </a>
          </app-card>
          
          <app-card class="p-6 text-center">
            <h3 class="text-lg font-semibold mb-4">Review Mistakes</h3>
            <p class="text-gray-600 mb-4">Learn from past errors</p>
            <app-button variant="ghost" class="w-full">Review</app-button>
          </app-card>
        </div>

        <!-- Recent Activity & Achievements -->
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <!-- Recent Activity -->
          <app-card>
            <app-card-header>
              <app-card-title>Recent Activity</app-card-title>
            </app-card-header>
            <app-card-content>
              <div class="space-y-4">
                <div class="flex items-center justify-between">
                  <div>
                    <div class="font-medium">Linear Equations Quiz</div>
                    <div class="text-sm text-gray-600">Scored 92% • 2 hours ago</div>
                  </div>
                  <app-badge variant="secondary" class="bg-green-100 text-green-800">Completed</app-badge>
                </div>
                
                <div class="flex items-center justify-between">
                  <div>
                    <div class="font-medium">Geometry Practice</div>
                    <div class="text-sm text-gray-600">15 problems solved • Yesterday</div>
                  </div>
                  <app-badge variant="secondary" class="bg-blue-100 text-blue-800">Practice</app-badge>
                </div>
                
                <div class="flex items-center justify-between">
                  <div>
                    <div class="font-medium">SAT Mock Test #3</div>
                    <div class="text-sm text-gray-600">1420 score • 3 days ago</div>
                  </div>
                  <app-badge variant="secondary" class="bg-purple-100 text-purple-800">Mock Test</app-badge>
                </div>
              </div>
            </app-card-content>
          </app-card>

          <!-- Achievements -->
          <app-card>
            <app-card-header>
              <app-card-title>Recent Achievements</app-card-title>
            </app-card-header>
            <app-card-content>
              <div class="space-y-4" *ngIf="achievements$ | async as achievements">
                <div *ngFor="let achievement of achievements.slice(0, 3)" class="flex items-center space-x-3">
                  <div class="text-2xl">{{ achievement.icon }}</div>
                  <div>
                    <div class="font-medium">{{ achievement.title }}</div>
                    <div class="text-sm text-gray-600">{{ achievement.description }}</div>
                  </div>
                  <app-badge 
                    [variant]="achievement.rarity === 'legendary' ? 'default' : 'secondary'"
                    [class]="getBadgeClass(achievement.rarity)">
                    {{ achievement.rarity }}
                  </app-badge>
                </div>
              </div>
            </app-card-content>
          </app-card>
        </div>
      </div>
    </div>
  `,
  styles: []
})
export class DashboardComponent implements OnInit {
  currentUser$: Observable<User | null>;
  achievements$: Observable<Achievement[]>;
  courses$: Observable<Course[]>;

  constructor(private dataService: DataService) {
    this.currentUser$ = this.dataService.getCurrentUser();
    this.achievements$ = this.dataService.getAchievements();
    this.courses$ = this.dataService.getCourses();
  }

  ngOnInit() {}

  getBadgeClass(rarity: string): string {
    const classes = {
      common: 'bg-gray-100 text-gray-800',
      rare: 'bg-blue-100 text-blue-800',
      epic: 'bg-purple-100 text-purple-800',
      legendary: 'bg-yellow-100 text-yellow-800'
    };
    return classes[rarity as keyof typeof classes] || classes.common;
  }
}