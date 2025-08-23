import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Observable } from 'rxjs';

import { DataService } from '@services/data.service';
import { ButtonComponent } from '@components/ui/button.component';
import { CardComponent, CardContentComponent, CardHeaderComponent, CardTitleComponent } from '@components/ui/card.component';
import { BadgeComponent } from '@components/ui/badge.component';
import { User } from '@/app/models';

@Component({
  selector: 'app-home',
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
              <h1 class="text-xl font-semibold text-gray-900">AcePrep</h1>
            </div>
            <div class="flex items-center space-x-4">
              <a routerLink="/dashboard">
                <app-button variant="ghost">Dashboard</app-button>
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
              <a routerLink="/profile">
                <app-button>Profile</app-button>
              </a>
            </div>
          </div>
        </div>
      </nav>

      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <!-- Welcome Section -->
        <div class="text-center mb-12" *ngIf="currentUser$ | async as user">
          <h2 class="text-4xl font-bold text-gray-900 mb-4">
            Welcome to AcePrep, {{ user.firstName || 'Student' }}! 🎯
          </h2>
          <p class="text-xl text-gray-600 max-w-3xl mx-auto">
            Your personalized AI-powered math learning journey starts here. 
            Master Algebra, Geometry, and SAT Math with adaptive practice and instant feedback.
          </p>
        </div>

        <!-- Progress Overview -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          <app-card class="text-center p-8">
            <div class="text-4xl font-bold text-edu-blue mb-2">72%</div>
            <div class="text-lg font-medium text-gray-700 mb-2">Algebra Progress</div>
            <div class="w-full bg-gray-200 rounded-full h-2">
              <div class="bg-edu-blue h-2 rounded-full" style="width: 72%"></div>
            </div>
          </app-card>
          
          <app-card class="text-center p-8">
            <div class="text-4xl font-bold text-edu-green mb-2">85%</div>
            <div class="text-lg font-medium text-gray-700 mb-2">Geometry Progress</div>
            <div class="w-full bg-gray-200 rounded-full h-2">
              <div class="bg-edu-green h-2 rounded-full" style="width: 85%"></div>
            </div>
          </app-card>
          
          <app-card class="text-center p-8">
            <div class="text-4xl font-bold text-purple-600 mb-2">45%</div>
            <div class="text-lg font-medium text-gray-700 mb-2">SAT Prep Progress</div>
            <div class="w-full bg-gray-200 rounded-full h-2">
              <div class="bg-purple-600 h-2 rounded-full" style="width: 45%"></div>
            </div>
          </app-card>
        </div>

        <!-- Goal Tracking -->
        <app-card class="mb-12">
          <app-card-header>
            <app-card-title>Your Learning Goals</app-card-title>
          </app-card-header>
          <app-card-content>
            <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div>
                <h3 class="text-lg font-semibold mb-4">SAT Score Goal: 1500</h3>
                <div class="space-y-3">
                  <div class="flex justify-between items-center">
                    <span class="text-sm text-gray-600">Current Score</span>
                    <span class="font-medium">1420</span>
                  </div>
                  <div class="flex justify-between items-center">
                    <span class="text-sm text-gray-600">Target Score</span>
                    <span class="font-medium">1500</span>
                  </div>
                  <div class="flex justify-between items-center">
                    <span class="text-sm text-gray-600">Progress</span>
                    <span class="font-medium text-edu-blue">75%</span>
                  </div>
                  <div class="w-full bg-gray-200 rounded-full h-3">
                    <div class="bg-edu-blue h-3 rounded-full" style="width: 75%"></div>
                  </div>
                </div>
              </div>
              
              <div>
                <h3 class="text-lg font-semibold mb-4">Study Timeline</h3>
                <div class="space-y-3">
                  <div class="flex justify-between items-center">
                    <span class="text-sm text-gray-600">Time Remaining</span>
                    <span class="font-medium">4 months</span>
                  </div>
                  <div class="flex justify-between items-center">
                    <span class="text-sm text-gray-600">Courses Remaining</span>
                    <span class="font-medium">6 courses</span>
                  </div>
                  <div class="flex justify-between items-center">
                    <span class="text-sm text-gray-600">Next Milestone</span>
                    <span class="font-medium text-edu-green">Algebra Completion</span>
                  </div>
                </div>
              </div>
            </div>
          </app-card-content>
        </app-card>

        <!-- Quick Actions -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <app-card class="p-6 text-center card-hover cursor-pointer">
            <a routerLink="/practice" class="block">
              <div class="text-3xl mb-4">📝</div>
              <h3 class="text-lg font-semibold mb-2">Start Practicing</h3>
              <p class="text-gray-600 text-sm">Continue where you left off</p>
            </a>
          </app-card>
          
          <app-card class="p-6 text-center card-hover cursor-pointer">
            <a routerLink="/mock-tests" class="block">
              <div class="text-3xl mb-4">🎯</div>
              <h3 class="text-lg font-semibold mb-2">Take Mock Test</h3>
              <p class="text-gray-600 text-sm">Get personalized study plan</p>
            </a>
          </app-card>
          
          <app-card class="p-6 text-center card-hover cursor-pointer">
            <a routerLink="/courses" class="block">
              <div class="text-3xl mb-4">📚</div>
              <h3 class="text-lg font-semibold mb-2">Browse Courses</h3>
              <p class="text-gray-600 text-sm">Explore learning materials</p>
            </a>
          </app-card>
          
          <app-card class="p-6 text-center card-hover cursor-pointer">
            <a routerLink="/profile" class="block">
              <div class="text-3xl mb-4">📊</div>
              <h3 class="text-lg font-semibold mb-2">View Progress</h3>
              <p class="text-gray-600 text-sm">Track your achievements</p>
            </a>
          </app-card>
        </div>
      </div>
    </div>
  `,
  styles: []
})
export class HomeComponent implements OnInit {
  currentUser$: Observable<User | null>;

  constructor(private dataService: DataService) {
    this.currentUser$ = this.dataService.getCurrentUser();
  }

  ngOnInit() {}
}