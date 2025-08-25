import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { ButtonComponent } from '../../components/ui/button.component';
import { CardComponent, CardContentComponent, CardHeaderComponent, CardTitleComponent } from '../../components/ui/card.component';
import { BadgeComponent } from '../../components/ui/badge.component';
import { SelectComponent } from '../../components/ui/select.component';
import { CheckboxComponent } from '../../components/ui/checkbox.component';
import { InputComponent } from '../../components/ui/input.component';
import { ProgressComponent } from '../../components/ui/progress.component';
import { SeparatorComponent } from '../../components/ui/separator.component';
import { DialogComponent } from '../../components/ui/dialog.component';

@Component({
  selector: 'app-mock-tests',
  standalone: true,
  imports: [
    CommonModule, 
    RouterModule, 
    FormsModule,
    ButtonComponent, 
    CardComponent, 
    CardContentComponent, 
    CardHeaderComponent, 
    CardTitleComponent, 
    BadgeComponent,
    SelectComponent,
    CheckboxComponent,
    InputComponent,
    ProgressComponent,
    SeparatorComponent,
    DialogComponent
  ],
  template: `
    <div class="min-h-screen bg-gray-50">
      <!-- Navigation -->
      <nav class="bg-white shadow-sm border-b">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="flex justify-between h-16">
            <div class="flex items-center">
              <h1 class="text-xl font-semibold text-gray-900">AcePrep Mock Tests</h1>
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
              <a routerLink="/profile">
                <app-button>Profile</app-button>
              </a>
            </div>
          </div>
        </div>
      </nav>

      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <!-- Header -->
        <div class="mb-8">
          <h2 class="text-3xl font-bold text-gray-900 mb-2">Mock Tests</h2>
          <p class="text-lg text-gray-600">Take practice tests to get personalized study plans and track your progress</p>
        </div>

        <!-- Quick Start -->
        <app-card class="mb-8">
          <app-card-header>
            <app-card-title>Start New Mock Test</app-card-title>
          </app-card-header>
          <app-card-content>
            <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div *ngFor="let test of availableTests" class="border rounded-lg p-4 hover:shadow-md transition-shadow cursor-pointer"
                   (click)="startTest(test)">
                <div class="flex items-center justify-between mb-3">
                  <h4 class="font-semibold">{{ test.title }}</h4>
                  <app-badge [class]="getTestTypeClass(test.type)">{{ test.type }}</app-badge>
                </div>
                <p class="text-sm text-gray-600 mb-3">{{ test.description }}</p>
                <div class="flex items-center justify-between text-sm text-gray-500">
                  <span>{{ test.questions }} questions</span>
                  <span>{{ test.duration }} min</span>
                </div>
                <app-button class="w-full mt-3">Start Test</app-button>
              </div>
            </div>
          </app-card-content>
        </app-card>

        <!-- Test History -->
        <app-card class="mb-8">
          <app-card-header>
            <app-card-title>Your Test History</app-card-title>
          </app-card-header>
          <app-card-content>
            <div class="space-y-4">
              <div *ngFor="let result of testHistory" class="border rounded-lg p-4">
                <div class="flex items-center justify-between mb-2">
                  <h4 class="font-semibold">{{ result.testName }}</h4>
                  <div class="flex items-center space-x-2">
                    <app-badge [class]="getScoreClass(result.score)">
                      {{ result.score }}/{{ result.totalScore }}
                    </app-badge>
                    <span class="text-sm text-gray-500">{{ result.date }}</span>
                  </div>
                </div>
                <div class="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                  <div>
                    <span class="text-gray-600">Accuracy:</span>
                    <span class="font-semibold ml-1">{{ result.accuracy }}%</span>
                  </div>
                  <div>
                    <span class="text-gray-600">Time:</span>
                    <span class="font-semibold ml-1">{{ result.timeSpent }}</span>
                  </div>
                  <div>
                    <span class="text-gray-600">Algebra:</span>
                    <span class="font-semibold ml-1">{{ result.subjects.algebra }}%</span>
                  </div>
                  <div>
                    <span class="text-gray-600">Geometry:</span>
                    <span class="font-semibold ml-1">{{ result.subjects.geometry }}%</span>
                  </div>
                </div>
                <div class="mt-3 flex space-x-2">
                  <app-button size="sm" variant="outline">View Details</app-button>
                  <app-button size="sm" variant="outline">Retake Test</app-button>
                  <app-button size="sm" variant="outline">Study Plan</app-button>
                </div>
              </div>
            </div>
          </app-card-content>
        </app-card>

        <!-- Performance Analytics -->
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <!-- Score Trend -->
          <app-card>
            <app-card-header>
              <app-card-title>Score Trend</app-card-title>
            </app-card-header>
            <app-card-content>
              <div class="space-y-4">
                <div *ngFor="let trend of scoreTrend" class="flex items-center justify-between">
                  <span class="text-sm">{{ trend.date }}</span>
                  <div class="flex items-center space-x-2">
                    <div class="w-32 bg-gray-200 rounded-full h-2">
                      <div class="bg-blue-500 h-2 rounded-full" [style.width.%]="(trend.score / 1600) * 100"></div>
                    </div>
                    <span class="text-sm font-semibold">{{ trend.score }}</span>
                  </div>
                </div>
              </div>
            </app-card-content>
          </app-card>

          <!-- Study Recommendations -->
          <app-card>
            <app-card-header>
              <app-card-title>Personalized Study Plan</app-card-title>
            </app-card-header>
            <app-card-content>
              <div class="space-y-4">
                <div *ngFor="let recommendation of studyRecommendations" class="border-l-4 border-blue-500 pl-4">
                  <h4 class="font-semibold">{{ recommendation.topic }}</h4>
                  <p class="text-sm text-gray-600">{{ recommendation.description }}</p>
                  <div class="flex items-center justify-between mt-2">
                    <app-badge variant="outline">{{ recommendation.priority }}</app-badge>
                    <app-button size="sm">Start Learning</app-button>
                  </div>
                </div>
              </div>
            </app-card-content>
          </app-card>
        </div>
      </div>
    </div>
  `
})
export class MockTestsComponent {
  availableTests = [
    {
      title: 'SAT Math Practice Test',
      type: 'Full Length',
      description: 'Complete SAT math section with calculator and no-calculator portions',
      questions: 58,
      duration: 80
    },
    {
      title: 'Algebra Quick Assessment',
      type: 'Subject Focus',
      description: 'Focus on linear equations, inequalities, and systems',
      questions: 20,
      duration: 25
    },
    {
      title: 'Geometry Diagnostic',
      type: 'Diagnostic',
      description: 'Identify strengths and weaknesses in geometric concepts',
      questions: 15,
      duration: 20
    }
  ];

  testHistory = [
    {
      testName: 'SAT Math Practice Test #3',
      score: 720,
      totalScore: 800,
      accuracy: 85,
      timeSpent: '75 min',
      date: '3 days ago',
      subjects: { algebra: 92, geometry: 78 }
    },
    {
      testName: 'Algebra Quick Assessment',
      score: 18,
      totalScore: 20,
      accuracy: 90,
      timeSpent: '22 min',
      date: '1 week ago',
      subjects: { algebra: 90, geometry: 0 }
    },
    {
      testName: 'SAT Math Practice Test #2',
      score: 680,
      totalScore: 800,
      accuracy: 78,
      timeSpent: '80 min',
      date: '2 weeks ago',
      subjects: { algebra: 85, geometry: 70 }
    }
  ];

  scoreTrend = [
    { date: 'Test #1', score: 620 },
    { date: 'Test #2', score: 680 },
    { date: 'Test #3', score: 720 },
    { date: 'Target', score: 1500 }
  ];

  studyRecommendations = [
    {
      topic: 'Quadratic Functions',
      description: 'Focus on graphing and solving quadratic equations',
      priority: 'High'
    },
    {
      topic: 'Circle Geometry',
      description: 'Review arc length, sector area, and inscribed angles',
      priority: 'Medium'
    },
    {
      topic: 'Data Analysis',
      description: 'Practice interpreting graphs and statistical measures',
      priority: 'Low'
    }
  ];

  startTest(test: any) {
    console.log('Starting test:', test.title);
    // Implementation for starting a test
  }

  getTestTypeClass(type: string): string {
    switch (type) {
      case 'Full Length': return 'bg-blue-100 text-blue-800';
      case 'Subject Focus': return 'bg-green-100 text-green-800';
      case 'Diagnostic': return 'bg-purple-100 text-purple-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  }

  getScoreClass(score: number): string {
    const percentage = (score / 800) * 100; // Assuming max score of 800
    if (percentage >= 80) return 'bg-green-100 text-green-800';
    if (percentage >= 60) return 'bg-yellow-100 text-yellow-800';
    return 'bg-red-100 text-red-800';
  }
}