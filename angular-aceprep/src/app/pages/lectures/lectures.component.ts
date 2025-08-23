import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ButtonComponent } from '@components/ui/button.component';
import { CardComponent, CardContentComponent, CardHeaderComponent, CardTitleComponent } from '@components/ui/card.component';
import { BadgeComponent } from '@components/ui/badge.component';

interface Lecture {
  id: string;
  title: string;
  description: string;
  duration: number;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  subject: string;
  unit: string;
  category: string;
  completed: boolean;
  locked: boolean;
  progress: number;
}

@Component({
  selector: 'app-lectures',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule, ButtonComponent, CardComponent, CardContentComponent, CardHeaderComponent, CardTitleComponent, BadgeComponent],
  template: `
    <div class="min-h-screen bg-gray-50">
      <!-- Navigation -->
      <nav class="bg-white shadow-sm border-b">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="flex justify-between h-16">
            <div class="flex items-center">
              <h1 class="text-xl font-semibold text-gray-900">AcePrep Lectures</h1>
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
          <h2 class="text-3xl font-bold text-gray-900 mb-2">Lectures</h2>
          <p class="text-lg text-gray-600">Comprehensive video lessons organized by units and categories</p>
        </div>

        <!-- Smart Filters -->
        <div class="space-y-6 mb-8">
          <!-- Quick Actions Bar -->
          <app-card>
            <app-card-content class="py-4">
              <div class="flex flex-wrap items-center gap-3">
                <div class="flex items-center space-x-2">
                  <span class="text-sm font-medium text-gray-700">Quick Filters:</span>
                </div>
                <button
                  [class]="selectedStatus === 'Not Started' ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-700'"
                  class="px-3 py-1 rounded-md text-sm hover:bg-gray-200 transition-colors"
                  (click)="toggleQuickFilter('status', 'Not Started')">
                  Not Started ({{ getFilteredCount('Not Started') }})
                </button>
                <button
                  [class]="selectedStatus === 'In Progress' ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-700'"
                  class="px-3 py-1 rounded-md text-sm hover:bg-gray-200 transition-colors"
                  (click)="toggleQuickFilter('status', 'In Progress')">
                  In Progress ({{ getFilteredCount('In Progress') }})
                </button>
                <button
                  [class]="selectedStatus === 'Completed' ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-700'"
                  class="px-3 py-1 rounded-md text-sm hover:bg-gray-200 transition-colors"
                  (click)="toggleQuickFilter('status', 'Completed')">
                  Completed ({{ getFilteredCount('Completed') }})
                </button>
                <button
                  [class]="selectedDifficulty === 'Easy' ? 'bg-green-600 text-white' : 'bg-gray-100 text-gray-700'"
                  class="px-3 py-1 rounded-md text-sm hover:bg-gray-200 transition-colors"
                  (click)="toggleQuickFilter('difficulty', 'Easy')">
                  Easy
                </button>
                <button
                  [class]="selectedDifficulty === 'Medium' ? 'bg-yellow-600 text-white' : 'bg-gray-100 text-gray-700'"
                  class="px-3 py-1 rounded-md text-sm hover:bg-gray-200 transition-colors"
                  (click)="toggleQuickFilter('difficulty', 'Medium')">
                  Medium
                </button>
                <button
                  [class]="selectedDifficulty === 'Hard' ? 'bg-red-600 text-white' : 'bg-gray-100 text-gray-700'"
                  class="px-3 py-1 rounded-md text-sm hover:bg-gray-200 transition-colors"
                  (click)="toggleQuickFilter('difficulty', 'Hard')">
                  Hard
                </button>
                <button
                  *ngIf="selectedStatus !== 'all' || selectedDifficulty !== 'all'"
                  class="px-3 py-1 rounded-md text-sm text-gray-500 hover:bg-gray-100 transition-colors"
                  (click)="clearAllFilters()">
                  Clear All
                </button>
              </div>
            </app-card-content>
          </app-card>

          <!-- Advanced Filters -->
          <app-card>
            <app-card-header>
              <app-card-title class="text-2xl font-bold">
                Advanced Filters & Search
              </app-card-title>
            </app-card-header>
            <app-card-content>
              <div class="space-y-6">
                <!-- Search and Sort Row -->
                <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div class="flex flex-col">
                    <label class="block text-sm font-medium text-gray-700 mb-2">Search</label>
                    <input
                      type="text"
                      placeholder="Search by title, description, or keywords..."
                      [(ngModel)]="searchTerm"
                      class="w-full h-10 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <div class="flex flex-col">
                    <label class="block text-sm font-medium text-gray-700 mb-2">Sort Order</label>
                    <select [(ngModel)]="sortBy" class="w-full h-10 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
                      <option value="unit">By Unit Order</option>
                      <option value="category">By Category</option>
                      <option value="difficulty">By Difficulty</option>
                      <option value="duration">By Duration</option>
                      <option value="progress">By Progress</option>
                    </select>
                  </div>
                </div>

                <!-- Subject and Learning Path -->
                <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div class="flex flex-col">
                    <label class="block text-sm font-medium text-gray-700 mb-2">Subject Area</label>
                    <select [(ngModel)]="selectedSubject" class="w-full h-10 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
                      <option value="all">All Subjects</option>
                      <option *ngFor="let subject of subjects" [value]="subject">
                        {{ subject }} ({{ getSubjectCount(subject) }} lectures)
                      </option>
                    </select>
                  </div>

                  <div class="flex flex-col">
                    <label class="block text-sm font-medium text-gray-700 mb-2">Learning Unit</label>
                    <select [(ngModel)]="selectedUnit" class="w-full h-10 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
                      <option value="all">All Units</option>
                      <option *ngFor="let unit of units" [value]="unit">
                        {{ unit }} ({{ getUnitCount(unit) }} lectures)
                      </option>
                    </select>
                  </div>

                  <div class="flex flex-col">
                    <label class="block text-sm font-medium text-gray-700 mb-2">Topic Category</label>
                    <select [(ngModel)]="selectedCategory" class="w-full h-10 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
                      <option value="all">All Categories</option>
                      <option *ngFor="let category of categories" [value]="category">
                        {{ category }} ({{ getCategoryCount(category) }} lectures)
                      </option>
                    </select>
                  </div>
                </div>
              </div>
            </app-card-content>
          </app-card>
        </div>

        <!-- Results Summary -->
        <div class="mb-6">
          <p class="text-gray-600">
            Showing {{ getSortedLectures().length }} lectures
            <span *ngIf="selectedSubject !== 'all'"> in {{ selectedSubject }}</span>
            <span *ngIf="selectedDifficulty !== 'all'"> • {{ selectedDifficulty }} difficulty</span>
            <span *ngIf="selectedStatus !== 'all'"> • {{ selectedStatus }}</span>
          </p>
        </div>

        <!-- Lecture Groups -->
        <div class="space-y-8">
          <div *ngFor="let group of getGroupedLectures() | keyvalue" class="space-y-4">
            <h3 class="text-2xl font-semibold text-gray-900 mb-4 flex items-center">
              📖 {{ group.key }}
              <app-badge variant="outline" class="ml-3">
                {{ group.value.length }} lectures
              </app-badge>
            </h3>
            
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <app-card *ngFor="let lecture of group.value" 
                        [class]="'hover:shadow-lg transition-shadow ' + (lecture.locked ? 'bg-gray-50 border-gray-300 opacity-75' : '')"
                <app-card-header>
                  <div class="flex items-start justify-between">
                    <div class="flex-1">
                      <app-card-title [class]="'text-lg mb-2 ' + (lecture.locked ? 'text-gray-500' : 'text-gray-900')">{{ lecture.title }}</app-card-title>
                      <app-badge [class]="getDifficultyClass(lecture.difficulty)" variant="secondary">
                        {{ lecture.difficulty }}
                      </app-badge>
                      <app-badge variant="outline" class="ml-2">
                        {{ lecture.category }}
                      </app-badge>
                    </div>
                    <div *ngIf="lecture.completed" class="text-green-500 text-xl">✅</div>
                    <div *ngIf="lecture.locked" class="text-gray-500 text-xl">🔒</div>
                  </div>
                </app-card-header>
                
                <app-card-content>
                  <p [class]="'mb-4 ' + (lecture.locked ? 'text-gray-400' : 'text-gray-600')">{{ lecture.description }}</p>
                  
                  <div class="space-y-3">
                    <!-- Duration -->
                    <div [class]="'flex items-center text-sm ' + (lecture.locked ? 'text-gray-400' : 'text-gray-500')">
                      <span class="mr-2">⏱️</span>
                      {{ lecture.duration }} minutes
                    </div>
                    
                    <!-- Progress -->
                    <div>
                      <div class="flex items-center justify-between text-sm mb-1">
                        <span [class]="getProgressStatus(lecture).color">{{ getProgressStatus(lecture).text }}</span>
                        <span class="text-gray-500">{{ lecture.progress }}%</span>
                      </div>
                      <div class="w-full bg-gray-200 rounded-full h-2">
                        <div class="bg-blue-600 h-2 rounded-full transition-all duration-300" 
                             [style.width.%]="lecture.progress"></div>
                      </div>
                    </div>
                    
                    <!-- Action Button -->
                    <a [routerLink]="'/lesson/' + lecture.id">
                      <app-button 
                        class="w-full mt-4" 
                        [disabled]="lecture.locked"
                        [variant]="lecture.completed ? 'outline' : 'default'">
                        <span *ngIf="lecture.locked">🔒 Locked</span>
                        <span *ngIf="!lecture.locked && lecture.completed">🏆 Review</span>
                        <span *ngIf="!lecture.locked && !lecture.completed && lecture.progress > 0">▶️ Continue</span>
                        <span *ngIf="!lecture.locked && !lecture.completed && lecture.progress === 0">▶️ Start</span>
                      </app-button>
                    </a>
                  </div>
                </app-card-content>
              </app-card>
            </div>
          </div>
        </div>

        <!-- No Results -->
        <app-card *ngIf="getSortedLectures().length === 0" class="text-center py-12">
          <app-card-content>
            <div class="text-4xl text-gray-400 mb-4">📖</div>
            <h3 class="text-lg font-semibold text-gray-900 mb-2">No lectures found</h3>
            <p class="text-gray-600">Try adjusting your filters or search terms</p>
          </app-card-content>
        </app-card>
      </div>
    </div>
  `
})
export class LecturesComponent {
  searchTerm = '';
  selectedSubject = 'all';
  selectedUnit = 'all';
  selectedCategory = 'all';
  selectedDifficulty = 'all';
  selectedStatus = 'all';
  sortBy = 'unit';

  mockLectures: Lecture[] = [
    // Unit 1: Algebra Fundamentals
    {
      id: "1",
      title: "Introduction to Linear Functions",
      description: "Learn the basics of linear functions and their graphs",
      duration: 15,
      difficulty: "Easy",
      subject: "Algebra",
      unit: "Unit 1: Algebra Fundamentals",
      category: "Linear Functions",
      completed: true,
      locked: false,
      progress: 100
    },
    {
      id: "2", 
      title: "Solving Linear Equations",
      description: "Master techniques for solving one-variable linear equations",
      duration: 20,
      difficulty: "Easy",
      subject: "Algebra",
      unit: "Unit 1: Algebra Fundamentals",
      category: "Linear Functions",
      completed: true,
      locked: false,
      progress: 100
    },
    {
      id: "3",
      title: "Graphing Linear Functions",
      description: "Understand how to graph linear functions and interpret slopes",
      duration: 25,
      difficulty: "Medium",
      subject: "Algebra",
      unit: "Unit 1: Algebra Fundamentals",
      category: "Linear Functions",
      completed: false,
      locked: false,
      progress: 65
    },
    {
      id: "4",
      title: "Systems of Linear Equations",
      description: "Learn to solve systems using substitution and elimination",
      duration: 30,
      difficulty: "Medium",
      subject: "Algebra",
      unit: "Unit 1: Algebra Fundamentals",
      category: "Linear Functions",
      completed: false,
      locked: false,
      progress: 0
    },
    
    // Unit 2: Advanced Algebra
    {
      id: "5",
      title: "Quadratic Functions Introduction",
      description: "Introduction to quadratic functions and their properties",
      duration: 22,
      difficulty: "Medium",
      subject: "Algebra",
      unit: "Unit 2: Advanced Algebra",
      category: "Quadratic Functions",
      completed: false,
      locked: false,
      progress: 0
    },
    {
      id: "6",
      title: "Solving Quadratic Equations",
      description: "Master factoring, completing the square, and quadratic formula",
      duration: 35,
      difficulty: "Hard",
      subject: "Algebra",
      unit: "Unit 2: Advanced Algebra",
      category: "Quadratic Functions",
      completed: false,
      locked: true,
      progress: 0
    },
    {
      id: "7",
      title: "Polynomial Operations",
      description: "Learn addition, subtraction, multiplication of polynomials",
      duration: 28,
      difficulty: "Hard",
      subject: "Algebra",
      unit: "Unit 2: Advanced Algebra",
      category: "Polynomials",
      completed: false,
      locked: true,
      progress: 0
    },

    // Unit 3: Geometry Basics
    {
      id: "8",
      title: "Points, Lines, and Planes",
      description: "Fundamental geometric concepts and definitions",
      duration: 18,
      difficulty: "Easy",
      subject: "Geometry",
      unit: "Unit 3: Geometry Basics",
      category: "Basic Concepts",
      completed: false,
      locked: false,
      progress: 0
    },
    {
      id: "9",
      title: "Angles and Angle Relationships",
      description: "Study different types of angles and their relationships",
      duration: 20,
      difficulty: "Easy",
      subject: "Geometry",
      unit: "Unit 3: Geometry Basics",
      category: "Basic Concepts",
      completed: false,
      locked: false,
      progress: 0
    },

    // Unit 4: Triangle Geometry
    {
      id: "10",
      title: "Triangle Classification",
      description: "Learn to classify triangles by sides and angles",
      duration: 16,
      difficulty: "Easy",
      subject: "Geometry",
      unit: "Unit 4: Triangle Geometry",
      category: "Triangle Properties",
      completed: false,
      locked: false,
      progress: 0
    },
    {
      id: "11",
      title: "Triangle Congruence Theorems",
      description: "Explore SSS, SAS, ASA, and AAS congruence theorems",
      duration: 30,
      difficulty: "Medium",
      subject: "Geometry",
      unit: "Unit 4: Triangle Geometry",
      category: "Triangle Properties",
      completed: false,
      locked: false,
      progress: 0
    },
    {
      id: "12",
      title: "Triangle Similarity",
      description: "Understanding similar triangles and proportional relationships",
      duration: 32,
      difficulty: "Hard",
      subject: "Geometry",
      unit: "Unit 4: Triangle Geometry",
      category: "Triangle Properties",
      completed: false,
      locked: true,
      progress: 0
    },

    // Unit 5: SAT Prep
    {
      id: "13",
      title: "SAT Math Strategy Overview",
      description: "Essential strategies for tackling SAT math questions",
      duration: 25,
      difficulty: "Easy",
      subject: "SAT Prep",
      unit: "Unit 5: SAT Math Preparation",
      category: "Test Strategy",
      completed: false,
      locked: false,
      progress: 0
    },
    {
      id: "14",
      title: "Heart of Algebra Review",
      description: "Review linear equations and systems for SAT",
      duration: 40,
      difficulty: "Medium",
      subject: "SAT Prep",
      unit: "Unit 5: SAT Math Preparation",
      category: "Content Review",
      completed: false,
      locked: false,
      progress: 0
    },
    {
      id: "15",
      title: "Problem Solving and Data Analysis",
      description: "Master ratios, percentages, and data interpretation",
      duration: 45,
      difficulty: "Hard",
      subject: "SAT Prep",
      unit: "Unit 5: SAT Math Preparation",
      category: "Content Review",
      completed: false,
      locked: true,
      progress: 0
    }
  ];

  // Get unique values for filters
  subjects = [...new Set(this.mockLectures.map(l => l.subject))];
  units = [...new Set(this.mockLectures.map(l => l.unit))];
  categories = [...new Set(this.mockLectures.map(l => l.category))];
  difficulties = ["Easy", "Medium", "Hard"];
  statuses = ["Not Started", "In Progress", "Completed"];

  getSortedLectures(): Lecture[] {
    // Filter lectures
    const filteredLectures = this.mockLectures.filter(lecture => {
      const matchesSearch = lecture.title.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
                           lecture.description.toLowerCase().includes(this.searchTerm.toLowerCase());
      const matchesSubject = this.selectedSubject === "all" || lecture.subject === this.selectedSubject;
      const matchesUnit = this.selectedUnit === "all" || lecture.unit === this.selectedUnit;
      const matchesCategory = this.selectedCategory === "all" || lecture.category === this.selectedCategory;
      const matchesDifficulty = this.selectedDifficulty === "all" || lecture.difficulty === this.selectedDifficulty;
      
      let matchesStatus = true;
      if (this.selectedStatus === "Completed") matchesStatus = lecture.completed;
      else if (this.selectedStatus === "In Progress") matchesStatus = !lecture.completed && lecture.progress > 0;
      else if (this.selectedStatus === "Not Started") matchesStatus = !lecture.completed && lecture.progress === 0;

      return matchesSearch && matchesSubject && matchesUnit && matchesCategory && matchesDifficulty && matchesStatus;
    });

    // Sort lectures
    return [...filteredLectures].sort((a, b) => {
      switch (this.sortBy) {
        case "unit":
          return a.unit.localeCompare(b.unit);
        case "category":
          return a.category.localeCompare(b.category);
        case "difficulty":
          const difficultyOrder = { "Easy": 1, "Medium": 2, "Hard": 3 };
          return difficultyOrder[a.difficulty] - difficultyOrder[b.difficulty];
        case "duration":
          return a.duration - b.duration;
        case "progress":
          return b.progress - a.progress;
        default:
          return a.unit.localeCompare(b.unit);
      }
    });
  }

  getGroupedLectures(): Record<string, Lecture[]> {
    const sortedLectures = this.getSortedLectures();
    return sortedLectures.reduce((groups, lecture) => {
      const key = lecture.unit;
      if (!groups[key]) groups[key] = [];
      groups[key].push(lecture);
      return groups;
    }, {} as Record<string, Lecture[]>);
  }

  getDifficultyClass(difficulty: string): string {
    switch (difficulty) {
      case 'Easy': return 'bg-green-100 text-green-800';
      case 'Medium': return 'bg-yellow-100 text-yellow-800';
      case 'Hard': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  }

  getProgressStatus(lecture: Lecture): { text: string; color: string } {
    if (lecture.completed) return { text: "Completed", color: "text-green-600" };
    if (lecture.progress > 0) return { text: "In Progress", color: "text-blue-600" };
    return { text: "Not Started", color: "text-gray-500" };
  }

  // Smart filter helper methods
  toggleQuickFilter(type: string, value: string): void {
    if (type === 'status') {
      this.selectedStatus = this.selectedStatus === value ? 'all' : value;
    } else if (type === 'difficulty') {
      this.selectedDifficulty = this.selectedDifficulty === value ? 'all' : value;
    }
  }

  clearAllFilters(): void {
    this.selectedStatus = 'all';
    this.selectedDifficulty = 'all';
    this.selectedSubject = 'all';
    this.selectedUnit = 'all';
    this.selectedCategory = 'all';
    this.searchTerm = '';
  }

  getFilteredCount(status: string): number {
    if (status === 'Not Started') {
      return this.mockLectures.filter(l => !l.completed && l.progress === 0).length;
    } else if (status === 'In Progress') {
      return this.mockLectures.filter(l => !l.completed && l.progress > 0).length;
    } else if (status === 'Completed') {
      return this.mockLectures.filter(l => l.completed).length;
    }
    return 0;
  }

  getSubjectIcon(subject: string): string {
    switch (subject) {
      case 'Algebra': return '🔢';
      case 'Geometry': return '📐';
      case 'SAT Prep': return '🎓';
      default: return '📚';
    }
  }

  getUnitIcon(unit: string): string {
    if (unit.includes('Fundamentals')) return '🏗️';
    if (unit.includes('Advanced')) return '🚀';
    if (unit.includes('Basics')) return '📐';
    if (unit.includes('Triangle')) return '📐';
    return '🎯';
  }

  getCategoryIcon(category: string): string {
    if (category.includes('Linear')) return '📈';
    if (category.includes('Quadratic')) return '⭕';
    if (category.includes('Basic')) return '🔤';
    if (category.includes('Triangle')) return '📐';
    if (category.includes('Strategy')) return '🎯';
    return '📚';
  }

  getSubjectCount(subject: string): number {
    return this.mockLectures.filter(l => l.subject === subject).length;
  }

  getUnitCount(unit: string): number {
    return this.mockLectures.filter(l => l.unit === unit).length;
  }

  getCategoryCount(category: string): number {
    return this.mockLectures.filter(l => l.category === category).length;
  }
}