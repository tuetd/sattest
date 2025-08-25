import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

// UI Components
import { ButtonComponent } from '../../components/ui/button.component';
import { CardComponent, CardContentComponent, CardHeaderComponent, CardTitleComponent } from '../../components/ui/card.component';
import { BadgeComponent } from '../../components/ui/badge.component';
import { SelectComponent } from '../../components/ui/select.component';
import { CheckboxComponent } from '../../components/ui/checkbox.component';
import { InputComponent } from '../../components/ui/input.component';
import { ProgressComponent } from '../../components/ui/progress.component';
import { SeparatorComponent } from '../../components/ui/separator.component';
import { DialogComponent } from '../../components/ui/dialog.component';

interface MockTestResult {
  id: string;
  subject: string;
  userId: string;
  score: number;
  totalQuestions: number;
  timeSpent: number;
  weakAreas: string[];
  completedAt: Date;
}

interface QuizWithResults {
  id: string;
  title: string;
  description: string;
  subject: string;
  difficulty: string;
  questions: number;
  timeLimit: number;
  lessonId?: string;
}

@Component({
  selector: 'app-mock-tests-enhanced',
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
    <div class="min-h-screen bg-white">
      <!-- Navigation -->
      <nav class="bg-white border-b border-edu-gray-100">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="flex justify-between h-16">
            <div class="flex items-center">
              <h1 class="text-xl font-semibold text-edu-gray-800">AcePrep Mock Tests</h1>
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

      <!-- Main Content -->
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <!-- Main Content -->
          <div class="lg:col-span-2 space-y-8">
            <!-- Header -->
            <div>
              <h2 class="text-3xl font-bold text-edu-gray-800 mb-2">Mock Tests & Study Plans</h2>
              <p class="text-lg text-edu-gray-600">Take practice tests to get personalized study plans and track your progress</p>
            </div>

            <!-- Subject Selection -->
            <app-card>
              <app-card-header>
                <app-card-title>Select Subject</app-card-title>
              </app-card-header>
              <app-card-content>
                <div class="flex flex-wrap gap-3">
                  <app-button 
                    *ngFor="let subject of subjects"
                    [variant]="selectedSubject === subject.id ? 'default' : 'outline'"
                    (click)="setSelectedSubject(subject.id)"
                    class="flex items-center space-x-2"
                    [attr.data-testid]="'subject-' + subject.id">
                    <span>{{ getSubjectIcon(subject.id) }}</span>
                    <span>{{ subject.name }}</span>
                  </app-button>
                </div>
              </app-card-content>
            </app-card>

            <!-- Test Generation Card -->
            <app-card>
              <app-card-header>
                <div class="flex items-center justify-between">
                  <app-card-title>🎯 Custom Test Generator</app-card-title>
                  <app-button 
                    variant="ghost" 
                    size="sm" 
                    (click)="toggleTestPlanGenerator()"
                    data-testid="toggle-generator">
                    <span class="mr-2">⚙️</span>
                    {{ showTestPlanGenerator ? 'Hide Options' : 'Show Options' }}
                  </app-button>
                </div>
              </app-card-header>
              <app-card-content *ngIf="showTestPlanGenerator">
                <div class="space-y-4 p-4 bg-edu-gray-50 rounded-lg">
                  <div class="grid md:grid-cols-3 gap-4">
                    <!-- Category Selection -->
                    <div>
                      <label class="text-sm font-medium text-edu-gray-600 mb-2 block">Category</label>
                      <select 
                        [(ngModel)]="selectedCategory" 
                        class="w-full px-3 py-2 border border-edu-gray-200 rounded-md"
                        data-testid="select-category">
                        <option value="all">All Topics</option>
                        <option *ngFor="let category of getAvailableCategories()" [value]="category.id">{{ category.name }}</option>
                      </select>
                    </div>

                    <!-- Difficulty Selection with Checkboxes -->
                    <div>
                      <label class="text-sm font-medium text-edu-gray-600 mb-2 block">Difficulty</label>
                      <div class="relative">
                        <button 
                          type="button"
                          class="w-full px-3 py-2 border border-edu-gray-200 rounded-md text-left bg-white"
                          (click)="toggleDifficultyDropdown()"
                          data-testid="select-difficulty">
                          <span *ngIf="selectedDifficulties.length === 0" class="text-edu-gray-500">Select Difficulty</span>
                          <span *ngIf="selectedDifficulties.length === 1">{{ getDifficultyName(selectedDifficulties[0]) }}</span>
                          <span *ngIf="selectedDifficulties.length > 1">{{ selectedDifficulties.length }} selected</span>
                        </button>
                        <div 
                          *ngIf="showDifficultyDropdown" 
                          class="absolute z-10 w-full mt-1 bg-white border border-edu-gray-200 rounded-md shadow-lg">
                          <div *ngFor="let difficulty of difficulties" 
                               class="flex items-center space-x-2 px-2 py-1.5 hover:bg-gray-50">
                            <input 
                              type="checkbox"
                              [id]="'difficulty-' + difficulty.id"
                              [checked]="selectedDifficulties.includes(difficulty.id)"
                              (change)="toggleDifficulty(difficulty.id)"
                              [attr.data-testid]="'checkbox-difficulty-' + difficulty.id"
                              class="rounded">
                            <label 
                              [for]="'difficulty-' + difficulty.id"
                              class="text-sm font-medium leading-none cursor-pointer flex-1"
                              (click)="toggleDifficulty(difficulty.id)">
                              {{ difficulty.name }}
                            </label>
                          </div>
                        </div>
                      </div>
                    </div>

                    <!-- Number of Questions -->
                    <div>
                      <label class="text-sm font-medium text-edu-gray-600 mb-2 block">Number of Questions</label>
                      <input 
                        type="number" 
                        [(ngModel)]="questionCount" 
                        min="1" 
                        max="50"
                        placeholder="Enter number of questions"
                        class="w-full px-3 py-2 border border-edu-gray-200 rounded-md text-center"
                        data-testid="input-question-count">
                    </div>
                  </div>

                  <!-- Generate Button -->
                  <app-button 
                    (click)="generateCustomTest()" 
                    class="w-full bg-edu-green hover:bg-green-700 text-white"
                    [disabled]="isGenerating"
                    data-testid="generate-test">
                    <span class="mr-2">🎯</span>
                    {{ isGenerating ? 'Generating...' : 'Generate Custom Test' }}
                  </app-button>
                </div>
              </app-card-content>
            </app-card>

            <!-- Available Preset Tests -->
            <app-card>
              <app-card-header>
                <app-card-title>Available {{ getSubjectDisplayName(selectedSubject) }} Tests</app-card-title>
              </app-card-header>
              <app-card-content>
                <div class="grid gap-4">
                  <div *ngFor="let test of getFilteredTests()" 
                       class="p-4 border border-edu-gray-100 rounded-lg bg-white hover:bg-edu-gray-25 transition-colors">
                    <div class="flex items-center justify-between mb-3">
                      <div class="flex items-center space-x-3">
                        <div class="w-10 h-10 bg-edu-blue-light rounded-lg flex items-center justify-center">
                          <span class="text-edu-blue">📝</span>
                        </div>
                        <div>
                          <h3 class="font-semibold text-edu-gray-800">{{ test.title }}</h3>
                          <p class="text-sm text-edu-gray-600">{{ test.description }}</p>
                        </div>
                      </div>
                      <app-button 
                        (click)="startTest(test.id)"
                        class="bg-edu-blue hover:bg-blue-700 text-white"
                        [attr.data-testid]="'start-test-' + test.id">
                        <span class="mr-2">▶️</span>
                        Start Test
                      </app-button>
                    </div>
                    <div class="flex items-center space-x-4 text-sm text-edu-gray-600">
                      <div class="flex items-center space-x-1">
                        <span>⏱️</span>
                        <span>{{ test.timeLimit }} minutes</span>
                      </div>
                      <div class="flex items-center space-x-1">
                        <span>📚</span>
                        <span>{{ test.questions }} questions</span>
                      </div>
                      <app-badge [class]="getDifficultyClass(test.difficulty)">{{ test.difficulty }}</app-badge>
                    </div>
                  </div>
                </div>
              </app-card-content>
            </app-card>

            <!-- Completed Tests Section -->
            <app-card *ngIf="filteredResults.length > 0">
              <app-card-header>
                <app-card-title>Completed {{ getSubjectDisplayName(selectedSubject) }} Tests</app-card-title>
              </app-card-header>
              <app-card-content>
                <div class="space-y-4">
                  <div *ngFor="let result of filteredResults" 
                       class="flex items-center justify-between p-4 border border-edu-gray-100 rounded-lg bg-green-25 hover:bg-green-50 transition-colors">
                    <div class="flex items-center space-x-4">
                      <div class="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                        <span class="text-green-600">✅</span>
                      </div>
                      <div>
                        <h3 class="font-semibold text-edu-gray-800">
                          {{ formatSubjectName(result.subject) }} Assessment
                        </h3>
                        <div class="flex items-center space-x-4 text-sm text-edu-gray-600">
                          <div class="flex items-center space-x-1">
                            <span>⏱️</span>
                            <span>{{ Math.floor(result.timeSpent / 60) }} minutes</span>
                          </div>
                          <div class="flex items-center space-x-1">
                            <span>📚</span>
                            <span>{{ result.totalQuestions }} questions</span>
                          </div>
                          <app-badge variant="secondary">Mixed</app-badge>
                        </div>
                        <div class="text-sm text-green-600 mt-1 font-medium">
                          ✓ Completed • Score: {{ result.score }}% • {{ result.completedAt | date:'shortDate' }}
                        </div>
                      </div>
                    </div>
                    <app-button 
                      class="bg-green-600 hover:bg-green-700 text-white"
                      (click)="openReportSummary(result)"
                      [attr.data-testid]="'report-summary-' + result.id">
                      <span class="mr-2">📊</span>
                      Report Summary
                    </app-button>
                  </div>
                </div>
              </app-card-content>
            </app-card>
          </div>

          <!-- Sidebar -->
          <div class="space-y-6">
            <!-- Performance Overview -->
            <app-card>
              <app-card-header>
                <app-card-title>Performance Overview</app-card-title>
              </app-card-header>
              <app-card-content>
                <div class="space-y-4">
                  <div>
                    <div class="flex justify-between items-center mb-2">
                      <span class="text-edu-gray-600">Average Score</span>
                      <span class="font-bold text-edu-blue">{{ averageScore }}%</span>
                    </div>
                    <app-progress [value]="averageScore" class="h-2"></app-progress>
                  </div>
                  <div class="flex justify-between items-center">
                    <span class="text-edu-gray-600">Tests Completed</span>
                    <span class="font-bold text-edu-gray-800">{{ filteredResults?.length || 0 }}</span>
                  </div>
                  <div *ngIf="latestResult" class="flex justify-between items-center">
                    <span class="text-edu-gray-600">Latest Score</span>
                    <span class="font-bold" [class]="getLatestScoreClass()">
                      {{ latestResult.score }}%
                    </span>
                  </div>
                </div>
              </app-card-content>
            </app-card>

            <!-- Study Recommendations -->
            <app-card *ngIf="latestResult && latestResult.weakAreas && latestResult.weakAreas.length > 0">
              <app-card-header>
                <app-card-title>Areas to Improve</app-card-title>
              </app-card-header>
              <app-card-content>
                <div class="space-y-3">
                  <div *ngFor="let area of latestResult.weakAreas" class="flex items-center justify-between">
                    <span class="text-edu-gray-800">{{ formatAreaName(area) }}</span>
                    <app-button size="sm" variant="outline">Practice</app-button>
                  </div>
                  <app-button class="w-full mt-4 bg-edu-green hover:bg-green-700 text-white">
                    <span class="mr-2">📈</span>
                    Create Study Plan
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
export class MockTestsEnhancedComponent implements OnInit {
  private http = inject(HttpClient);

  // State Management
  selectedSubject = 'algebra';
  selectedCategory = 'all';
  selectedDifficulties: string[] = [];
  questionCount = 20;
  showTestPlanGenerator = false;
  showDifficultyDropdown = false;
  isGenerating = false;

  // Data Arrays
  subjects = [
    { id: 'algebra', name: 'Algebra' },
    { id: 'geometry', name: 'Geometry' },
    { id: 'sat', name: 'SAT Prep' }
  ];

  difficulties = [
    { id: 'easy', name: 'Easy' },
    { id: 'medium', name: 'Medium' },
    { id: 'hard', name: 'Hard' }
  ];

  categories = {
    algebra: [
      { id: 'linear_equations', name: 'Linear Equations' },
      { id: 'quadratic_equations', name: 'Quadratic Equations' },
      { id: 'inequalities', name: 'Inequalities' },
      { id: 'systems', name: 'Systems of Equations' },
      { id: 'functions', name: 'Functions' }
    ],
    geometry: [
      { id: 'triangles', name: 'Triangles' },
      { id: 'circles', name: 'Circles' },
      { id: 'area_perimeter', name: 'Area & Perimeter' },
      { id: 'angles', name: 'Angles' },
      { id: 'coordinate_geometry', name: 'Coordinate Geometry' }
    ],
    sat: [
      { id: 'heart_of_algebra', name: 'Heart of Algebra' },
      { id: 'problem_solving', name: 'Problem Solving' },
      { id: 'passport_to_advanced_math', name: 'Passport to Advanced Math' },
      { id: 'additional_topics', name: 'Additional Topics' }
    ]
  };

  // Mock Data
  mockTests: QuizWithResults[] = [
    {
      id: 'algebra-mock-test',
      title: 'Algebra Comprehensive Test',
      description: 'Complete assessment covering linear equations, quadratics, and systems',
      subject: 'algebra',
      difficulty: 'Mixed',
      questions: 20,
      timeLimit: 45,
      lessonId: null
    },
    {
      id: 'geometry-mock-test',
      title: 'Geometry Assessment',
      description: 'Covering triangles, circles, area, and coordinate geometry',
      subject: 'geometry',
      difficulty: 'Mixed',
      questions: 15,
      timeLimit: 30,
      lessonId: null
    },
    {
      id: 'sat-math-test',
      title: 'SAT Math Practice Test',
      description: 'Full-length SAT Math section with calculator and no-calculator portions',
      subject: 'sat',
      difficulty: 'Mixed',
      questions: 58,
      timeLimit: 80,
      lessonId: null
    }
  ];

  // Mock completed test results
  allResults: MockTestResult[] = [
    {
      id: 'result-1',
      subject: 'algebra',
      userId: 'user-1',
      score: 85,
      totalQuestions: 15,
      timeSpent: 1800,
      weakAreas: ['quadratic_equations'],
      completedAt: new Date('2025-01-30T10:30:00Z')
    },
    {
      id: 'result-2',
      subject: 'algebra',
      userId: 'user-1',
      score: 92,
      totalQuestions: 20,
      timeSpent: 2100,
      weakAreas: ['factoring'],
      completedAt: new Date('2025-01-28T14:15:00Z')
    },
    {
      id: 'result-3',
      subject: 'geometry',
      userId: 'user-1',
      score: 78,
      totalQuestions: 12,
      timeSpent: 1500,
      weakAreas: ['area_perimeter', 'angles'],
      completedAt: new Date('2025-01-29T16:45:00Z')
    },
    {
      id: 'result-4',
      subject: 'sat',
      userId: 'user-1',
      score: 74,
      totalQuestions: 40,
      timeSpent: 3600,
      weakAreas: ['calculator_section', 'no_calculator_section'],
      completedAt: new Date('2025-01-26T09:00:00Z')
    }
  ];

  ngOnInit() {
    // Initialize component
  }

  // Computed Properties
  get filteredResults(): MockTestResult[] {
    return this.allResults.filter(result => result.subject === this.selectedSubject);
  }

  get averageScore(): number {
    if (this.filteredResults.length === 0) return 0;
    const total = this.filteredResults.reduce((sum, result) => sum + result.score, 0);
    return Math.round(total / this.filteredResults.length);
  }

  get latestResult(): MockTestResult | undefined {
    return this.filteredResults.length > 0 ? this.filteredResults[0] : undefined;
  }

  // Subject Methods
  setSelectedSubject(subjectId: string) {
    this.selectedSubject = subjectId;
    this.selectedCategory = 'all';
    this.selectedDifficulties = [];
  }

  getSubjectIcon(subjectId: string): string {
    switch (subjectId) {
      case 'algebra': return '📐';
      case 'geometry': return '🔺';
      case 'sat': return '🎯';
      default: return '📚';
    }
  }

  getSubjectDisplayName(subjectId: string): string {
    const subject = this.subjects.find(s => s.id === subjectId);
    return subject ? subject.name : '';
  }

  // Generator Methods
  toggleTestPlanGenerator() {
    this.showTestPlanGenerator = !this.showTestPlanGenerator;
  }

  toggleDifficultyDropdown() {
    this.showDifficultyDropdown = !this.showDifficultyDropdown;
  }

  toggleDifficulty(difficultyId: string) {
    const index = this.selectedDifficulties.indexOf(difficultyId);
    if (index > -1) {
      this.selectedDifficulties.splice(index, 1);
    } else {
      this.selectedDifficulties.push(difficultyId);
    }
  }

  getDifficultyName(id: string): string {
    return this.difficulties.find(d => d.id === id)?.name || '';
  }

  getAvailableCategories() {
    return this.categories[this.selectedSubject as keyof typeof this.categories] || [];
  }

  generateCustomTest() {
    if (this.selectedDifficulties.length === 0) {
      alert('Please select at least one difficulty level');
      return;
    }

    this.isGenerating = true;
    
    // Simulate API call
    setTimeout(() => {
      console.log('Generated custom test:', {
        subject: this.selectedSubject,
        category: this.selectedCategory,
        difficulties: this.selectedDifficulties,
        questionCount: this.questionCount
      });
      this.isGenerating = false;
      this.showTestPlanGenerator = false;
      // In real implementation, navigate to quiz page
    }, 1500);
  }

  // Test Methods
  getFilteredTests(): QuizWithResults[] {
    return this.mockTests.filter(test => test.subject === this.selectedSubject);
  }

  startTest(testId: string) {
    console.log('Starting test:', testId);
    // In real implementation, navigate to quiz page
  }

  openReportSummary(result: MockTestResult) {
    console.log('Opening report for:', result.id);
    // In real implementation, open detailed report modal
  }

  // Utility Methods
  formatSubjectName(subject: string): string {
    const lowerSubject = subject.toLowerCase();
    if (lowerSubject === 'sat prep' || lowerSubject === 'sat_prep' || lowerSubject === 'sat') {
      return lowerSubject === 'sat' ? 'SAT' : 'SAT Prep';
    }
    return subject.charAt(0).toUpperCase() + subject.slice(1);
  }

  formatAreaName(area: string): string {
    return area.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
  }

  getDifficultyClass(difficulty: string): string {
    switch (difficulty.toLowerCase()) {
      case 'easy': return 'bg-edu-green-light text-edu-green';
      case 'medium': return 'bg-edu-warning-light text-edu-warning';
      case 'hard': return 'bg-red-100 text-red-800';
      case 'mixed': return 'bg-edu-blue-light text-edu-blue';
      default: return 'bg-edu-gray-100 text-edu-gray-800';
    }
  }

  getLatestScoreClass(): string {
    if (!this.latestResult) return '';
    return this.latestResult.score >= 80 ? 'text-edu-success' :
           this.latestResult.score >= 60 ? 'text-edu-warning' : 'text-red-500';
  }

  Math = Math; // Make Math available in template
}