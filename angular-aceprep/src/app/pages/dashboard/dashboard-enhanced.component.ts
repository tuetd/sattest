import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

// UI Components
import { ButtonComponent } from '../../components/ui/button.component';
import { CardComponent, CardContentComponent, CardHeaderComponent, CardTitleComponent } from '../../components/ui/card.component';
import { BadgeComponent } from '../../components/ui/badge.component';
import { ProgressComponent } from '../../components/ui/progress.component';

interface DashboardData {
  stats: {
    totalHours: number;
    completedCourses: number;
    averageScore: number;
    currentStreak: number;
  };
  weeklyProgress: Array<{
    day: string;
    hours: number;
  }>;
  recentActivity: Array<{
    id: string;
    type: string;
    title: string;
    timestamp: string;
    score?: number;
  }>;
  upcomingDeadlines: Array<{
    id: string;
    title: string;
    date: string;
    type: string;
  }>;
}

interface GoalProgress {
  targetSATScore: number;
  currentEstimate: number;
  studyHoursTarget: number;
  studyHoursCompleted: number;
  coursesCompleted: number;
  totalCourses: number;
  timeRemaining: string;
}

@Component({
  selector: 'app-dashboard-enhanced',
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
    ProgressComponent
  ],
  template: `
    <div class="min-h-screen bg-white">
      <!-- Navigation -->
      <nav class="bg-white border-b border-edu-gray-100">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="flex justify-between h-16">
            <div class="flex items-center">
              <h1 class="text-xl font-semibold text-edu-gray-800">AcePrep Dashboard</h1>
            </div>
            <div class="flex items-center space-x-4">
              <a routerLink="/home">
                <app-button variant="ghost">Home</app-button>
              </a>
              <a routerLink="/courses">
                <app-button variant="ghost">Courses</app-button>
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

      <!-- Main Content -->
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <!-- Main Content -->
          <div class="lg:col-span-2 space-y-8">
            <!-- Welcome Header -->
            <div>
              <h2 class="text-3xl font-bold text-edu-gray-800 mb-2">Welcome back! 👋</h2>
              <p class="text-lg text-edu-gray-600">Track your learning progress and achieve your goals</p>
            </div>

            <!-- Progress Summary Cards -->
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <app-card>
                <app-card-content class="p-6 text-center">
                  <div class="text-3xl font-bold text-edu-blue mb-1">{{ dashboardData?.stats.totalHours || 0 }}h</div>
                  <div class="text-sm text-edu-gray-600">Study Hours</div>
                </app-card-content>
              </app-card>
              <app-card>
                <app-card-content class="p-6 text-center">
                  <div class="text-3xl font-bold text-edu-green mb-1">{{ dashboardData?.stats.averageScore || 0 }}%</div>
                  <div class="text-sm text-edu-gray-600">Avg Score</div>
                </app-card-content>
              </app-card>
              <app-card>
                <app-card-content class="p-6 text-center">
                  <div class="text-3xl font-bold text-edu-purple mb-1">{{ dashboardData?.stats.completedCourses || 0 }}</div>
                  <div class="text-sm text-edu-gray-600">Completed</div>
                </app-card-content>
              </app-card>
              <app-card>
                <app-card-content class="p-6 text-center">
                  <div class="text-3xl font-bold text-edu-warning mb-1">{{ dashboardData?.stats.currentStreak || 0 }}</div>
                  <div class="text-sm text-edu-gray-600">Day Streak</div>
                </app-card-content>
              </app-card>
            </div>

            <!-- Enhanced Goal Progress -->
            <app-card>
              <app-card-header>
                <app-card-title>🎯 Goal Progress Summary</app-card-title>
              </app-card-header>
              <app-card-content>
                <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <!-- SAT Score Goal -->
                  <div class="text-center">
                    <div class="text-2xl font-bold text-edu-blue mb-2">{{ goalProgress.currentEstimate }}</div>
                    <div class="text-sm text-edu-gray-600 mb-2">Current SAT Estimate</div>
                    <app-progress 
                      [value]="(goalProgress.currentEstimate / goalProgress.targetSATScore) * 100" 
                      class="h-2 mb-2">
                    </app-progress>
                    <div class="text-xs text-edu-gray-500">Target: {{ goalProgress.targetSATScore }}</div>
                  </div>

                  <!-- Study Hours Goal -->
                  <div class="text-center">
                    <div class="text-2xl font-bold text-edu-green mb-2">{{ goalProgress.studyHoursCompleted }}h</div>
                    <div class="text-sm text-edu-gray-600 mb-2">Study Hours Completed</div>
                    <app-progress 
                      [value]="(goalProgress.studyHoursCompleted / goalProgress.studyHoursTarget) * 100" 
                      class="h-2 mb-2">
                    </app-progress>
                    <div class="text-xs text-edu-gray-500">Target: {{ goalProgress.studyHoursTarget }}h</div>
                  </div>

                  <!-- Course Progress -->
                  <div class="text-center">
                    <div class="text-2xl font-bold text-edu-purple mb-2">{{ goalProgress.coursesCompleted }}/{{ goalProgress.totalCourses }}</div>
                    <div class="text-sm text-edu-gray-600 mb-2">Courses Completed</div>
                    <app-progress 
                      [value]="(goalProgress.coursesCompleted / goalProgress.totalCourses) * 100" 
                      class="h-2 mb-2">
                    </app-progress>
                    <div class="text-xs text-edu-gray-500">{{ goalProgress.timeRemaining }} remaining</div>
                  </div>
                </div>
              </app-card-content>
            </app-card>

            <!-- Weekly Progress Chart -->
            <app-card>
              <app-card-header>
                <app-card-title>📊 Weekly Study Hours</app-card-title>
              </app-card-header>
              <app-card-content>
                <div class="space-y-4">
                  <div *ngFor="let day of dashboardData?.weeklyProgress || []" class="flex items-center justify-between">
                    <span class="text-sm font-medium text-edu-gray-700 w-12">{{ day.day }}</span>
                    <div class="flex-1 mx-4">
                      <div class="w-full bg-edu-gray-200 rounded-full h-3">
                        <div class="bg-edu-blue h-3 rounded-full transition-all duration-300" 
                             [style.width.%]="(day.hours / 4) * 100"></div>
                      </div>
                    </div>
                    <span class="text-sm text-edu-gray-600 w-8">{{ day.hours }}h</span>
                  </div>
                </div>
              </app-card-content>
            </app-card>

            <!-- Quick Actions -->
            <app-card>
              <app-card-header>
                <app-card-title>⚡ Quick Actions</app-card-title>
              </app-card-header>
              <app-card-content>
                <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <app-button 
                    routerLink="/practice" 
                    class="h-20 flex flex-col items-center justify-center bg-edu-blue hover:bg-blue-700 text-white">
                    <span class="text-2xl mb-1">🎯</span>
                    <span class="text-sm">Start Practice</span>
                  </app-button>
                  <app-button 
                    routerLink="/mock-tests" 
                    class="h-20 flex flex-col items-center justify-center bg-edu-green hover:bg-green-700 text-white">
                    <span class="text-2xl mb-1">📝</span>
                    <span class="text-sm">Take Mock Test</span>
                  </app-button>
                  <app-button 
                    routerLink="/courses" 
                    class="h-20 flex flex-col items-center justify-center bg-edu-purple hover:bg-purple-700 text-white">
                    <span class="text-2xl mb-1">📚</span>
                    <span class="text-sm">Browse Courses</span>
                  </app-button>
                </div>
              </app-card-content>
            </app-card>

            <!-- Weekly Plan with Navigation -->
            <app-card>
              <app-card-header>
                <div class="flex items-center justify-between">
                  <app-card-title>{{ getWeekTitle() }}</app-card-title>
                  <div class="flex items-center space-x-2">
                    <app-button
                      variant="ghost"
                      size="sm"
                      (click)="navigateWeek('backward')"
                      class="h-7 w-7 p-0"
                      data-testid="previous-week">
                      <span>←</span>
                    </app-button>
                    <app-button
                      variant="ghost"
                      size="sm"
                      (click)="currentWeekOffset = 0"
                      [class]="'h-7 px-2 text-xs ' + (currentWeekOffset === 0 ? 'bg-edu-blue-light text-edu-blue' : '')"
                      data-testid="current-week">
                      Today
                    </app-button>
                    <app-button
                      variant="ghost"
                      size="sm"
                      (click)="navigateWeek('forward')"
                      class="h-7 w-7 p-0"
                      data-testid="next-week">
                      <span>→</span>
                    </app-button>
                  </div>
                </div>
              </app-card-header>
              <app-card-content>
                <div class="space-y-2">
                  <div *ngFor="let item of getWeeklyPlan()" 
                       [class]="'flex items-center justify-between p-2 rounded ' + 
                                (item.status === 'completed' ? 'bg-green-50 border border-green-200' :
                                 item.status === 'progress' ? 'bg-yellow-50 border border-yellow-200' :
                                 'bg-edu-gray-50')">
                    <div class="flex items-center space-x-2">
                      <span *ngIf="item.icon === 'check'" class="text-green-500">✅</span>
                      <span *ngIf="item.icon === 'clock'" class="text-orange-500">🕐</span>
                      <span *ngIf="item.icon === 'circle'" class="w-4 h-4 rounded-full border-2 border-edu-gray-300 inline-block"></span>
                      <span class="text-sm">{{ item.title }}</span>
                    </div>
                    <span [class]="'text-xs px-2 py-1 rounded ' + 
                                  (item.status === 'completed' ? 'bg-edu-green-light text-edu-green' :
                                   item.status === 'progress' ? 'bg-edu-blue-light text-edu-blue' :
                                   'bg-gray-100 text-gray-700')">
                      {{ item.status === 'completed' ? 'Completed' : 
                         item.status === 'progress' ? 'In Progress' : 'Upcoming' }}
                    </span>
                  </div>
                </div>
                <div *ngIf="currentWeekOffset !== 0" class="mt-3 pt-3 border-t border-edu-gray-100">
                  <div class="flex items-center justify-center">
                    <app-button
                      variant="outline"
                      size="sm"
                      (click)="currentWeekOffset = 0"
                      class="text-xs"
                      data-testid="back-to-current-week">
                      <span class="mr-1">📅</span>
                      Back to Current Week
                    </app-button>
                  </div>
                </div>
              </app-card-content>
            </app-card>
          </div>

          <!-- Sidebar -->
          <div class="space-y-6">
            <!-- Recent Activity -->
            <app-card>
              <app-card-header>
                <app-card-title>📈 Recent Activity</app-card-title>
              </app-card-header>
              <app-card-content>
                <div class="space-y-4">
                  <div *ngFor="let activity of dashboardData?.recentActivity || []" 
                       class="flex items-center space-x-3">
                    <div class="w-8 h-8 bg-edu-blue-light rounded-full flex items-center justify-center">
                      <span class="text-xs">{{ getActivityIcon(activity.type) }}</span>
                    </div>
                    <div class="flex-1">
                      <div class="text-sm font-medium text-edu-gray-800">{{ activity.title }}</div>
                      <div class="text-xs text-edu-gray-500">{{ activity.timestamp }}</div>
                    </div>
                    <div *ngIf="activity.score" class="text-sm font-bold text-edu-green">
                      {{ activity.score }}%
                    </div>
                  </div>
                </div>
              </app-card-content>
            </app-card>

            <!-- Upcoming Test Dates -->
            <app-card>
              <app-card-header>
                <app-card-title>📅 Upcoming Deadlines</app-card-title>
              </app-card-header>
              <app-card-content>
                <div class="space-y-3">
                  <div *ngFor="let deadline of dashboardData?.upcomingDeadlines || []" 
                       class="flex items-center justify-between p-3 bg-edu-gray-50 rounded-lg">
                    <div>
                      <div class="text-sm font-medium text-edu-gray-800">{{ deadline.title }}</div>
                      <div class="text-xs text-edu-gray-500">{{ deadline.date }}</div>
                    </div>
                    <app-badge [class]="getDeadlineTypeClass(deadline.type)">
                      {{ deadline.type }}
                    </app-badge>
                  </div>
                </div>
              </app-card-content>
            </app-card>

            <!-- Leaderboard -->
            <app-card>
              <app-card-header>
                <app-card-title>🏆 Leaderboard</app-card-title>
              </app-card-header>
              <app-card-content>
                <div class="text-center">
                  <div class="text-4xl font-bold text-edu-blue mb-2">#{{ userRank }}</div>
                  <div class="text-sm text-edu-gray-600 mb-4">Your Rank</div>
                  <div class="flex items-center justify-center space-x-2 mb-4">
                    <app-badge class="bg-edu-gold text-edu-gold-dark">Level {{ userLevel }}</app-badge>
                    <app-badge class="bg-edu-warning-light text-edu-warning">{{ userStreak }} Day Streak</app-badge>
                  </div>
                  <app-button variant="outline" class="w-full">View Full Leaderboard</app-button>
                </div>
              </app-card-content>
            </app-card>

            <!-- Achievement Badges -->
            <app-card>
              <app-card-header>
                <app-card-title>🏅 Recent Achievements</app-card-title>
              </app-card-header>
              <app-card-content>
                <div class="grid grid-cols-3 gap-3">
                  <div *ngFor="let badge of recentBadges" 
                       class="flex flex-col items-center p-3 bg-edu-gray-50 rounded-lg">
                    <span class="text-2xl mb-1">{{ badge.icon }}</span>
                    <span class="text-xs text-center text-edu-gray-600">{{ badge.name }}</span>
                  </div>
                </div>
              </app-card-content>
            </app-card>
          </div>
        </div>
      </div>
    </div>
  `
})
export class DashboardEnhancedComponent implements OnInit {
  private http = inject(HttpClient);

  dashboardData: DashboardData | null = null;
  currentWeekOffset = 0; // 0 = this week, -1 = last week, 1 = next week
  
  goalProgress: GoalProgress = {
    targetSATScore: 1450,
    currentEstimate: 1320,
    studyHoursTarget: 120,
    studyHoursCompleted: 45,
    coursesCompleted: 2,
    totalCourses: 6,
    timeRemaining: '3 months'
  };

  userRank = 12;
  userLevel = 7;
  userStreak = 14;

  recentBadges = [
    { icon: '🔥', name: 'Week Streak' },
    { icon: '⭐', name: 'High Score' },
    { icon: '📈', name: 'Improving' },
    { icon: '🎯', name: 'Accuracy' },
    { icon: '💯', name: 'Perfect' },
    { icon: '⚡', name: 'Speed' }
  ];

  ngOnInit() {
    this.loadDashboardData();
  }

  private loadDashboardData() {
    // Simulate API call - in real implementation, use HTTP service
    this.dashboardData = {
      stats: {
        totalHours: 67.5,
        completedCourses: 2,
        averageScore: 87,
        currentStreak: 14
      },
      weeklyProgress: [
        { day: 'Mon', hours: 2.5 },
        { day: 'Tue', hours: 1.8 },
        { day: 'Wed', hours: 3.2 },
        { day: 'Thu', hours: 2.1 },
        { day: 'Fri', hours: 2.8 },
        { day: 'Sat', hours: 1.5 },
        { day: 'Sun', hours: 2.0 }
      ],
      recentActivity: [
        {
          id: '1',
          type: 'practice',
          title: 'Completed Algebra Practice',
          timestamp: '2 hours ago',
          score: 92
        },
        {
          id: '2',
          type: 'test',
          title: 'Geometry Mock Test',
          timestamp: '1 day ago',
          score: 85
        },
        {
          id: '3',
          type: 'lesson',
          title: 'Watched Quadratic Functions',
          timestamp: '2 days ago'
        },
        {
          id: '4',
          type: 'practice',
          title: 'Linear Equations Practice',
          timestamp: '3 days ago',
          score: 88
        }
      ],
      upcomingDeadlines: [
        {
          id: '1',
          title: 'SAT Registration Deadline',
          date: 'Feb 15, 2025',
          type: 'Important'
        },
        {
          id: '2',
          title: 'Practice Test #5',
          date: 'Feb 20, 2025',
          type: 'Test'
        },
        {
          id: '3',
          title: 'Course Assignment',
          date: 'Feb 25, 2025',
          type: 'Assignment'
        }
      ]
    };
  }

  getActivityIcon(type: string): string {
    switch (type) {
      case 'practice': return '🎯';
      case 'test': return '📝';
      case 'lesson': return '📚';
      case 'achievement': return '🏅';
      default: return '📊';
    }
  }

  getDeadlineTypeClass(type: string): string {
    switch (type.toLowerCase()) {
      case 'important': return 'bg-red-100 text-red-800';
      case 'test': return 'bg-edu-blue-light text-edu-blue';
      case 'assignment': return 'bg-edu-warning-light text-edu-warning';
      default: return 'bg-edu-gray-100 text-edu-gray-800';
    }
  }

  // Week navigation methods
  navigateWeek(direction: 'forward' | 'backward') {
    if (direction === 'forward') {
      this.currentWeekOffset += 1;
    } else {
      this.currentWeekOffset -= 1;
    }
  }

  getWeekTitle(): string {
    if (this.currentWeekOffset === 0) return "This Week's Plan";
    if (this.currentWeekOffset === -1) return "Last Week's Plan";
    if (this.currentWeekOffset === 1) return "Next Week's Plan";
    if (this.currentWeekOffset < 0) return `${Math.abs(this.currentWeekOffset)} Weeks Ago`;
    return `${this.currentWeekOffset} Weeks Ahead`;
  }

  getWeeklyPlan(): Array<{title: string, status: string, icon: string}> {
    if (this.currentWeekOffset === 0) {
      // Current week data
      return [
        { title: 'Linear Equations Review', status: 'completed', icon: 'check' },
        { title: 'Quadratic Functions', status: 'progress', icon: 'clock' },
        { title: 'Polynomial Operations', status: 'upcoming', icon: 'circle' }
      ];
    } else if (this.currentWeekOffset === -1) {
      // Last week - mostly completed
      return [
        { title: 'Linear Systems Review', status: 'completed', icon: 'check' },
        { title: 'Graphing Functions', status: 'completed', icon: 'check' },
        { title: 'Word Problems Practice', status: 'completed', icon: 'check' },
        { title: 'Quiz: Linear Algebra', status: 'completed', icon: 'check' }
      ];
    } else if (this.currentWeekOffset === 1) {
      // Next week - all upcoming
      return [
        { title: 'Exponential Functions', status: 'upcoming', icon: 'circle' },
        { title: 'Logarithmic Functions', status: 'upcoming', icon: 'circle' },
        { title: 'Function Transformations', status: 'upcoming', icon: 'circle' },
        { title: 'Practice Test #3', status: 'upcoming', icon: 'circle' }
      ];
    } else if (this.currentWeekOffset === -2) {
      // Two weeks ago
      return [
        { title: 'Factoring Review', status: 'completed', icon: 'check' },
        { title: 'Quadratic Formula', status: 'completed', icon: 'check' },
        { title: 'Completing the Square', status: 'completed', icon: 'check' },
        { title: 'Mock Test #1', status: 'completed', icon: 'check' }
      ];
    } else if (this.currentWeekOffset === 2) {
      // Two weeks ahead
      return [
        { title: 'Rational Functions', status: 'upcoming', icon: 'circle' },
        { title: 'Sequences and Series', status: 'upcoming', icon: 'circle' },
        { title: 'Probability Basics', status: 'upcoming', icon: 'circle' },
        { title: 'Comprehensive Review', status: 'upcoming', icon: 'circle' }
      ];
    } else {
      // Default plan for other weeks
      return [
        { title: 'Topic Review', status: 'upcoming', icon: 'circle' },
        { title: 'Practice Problems', status: 'upcoming', icon: 'circle' },
        { title: 'Assessment', status: 'upcoming', icon: 'circle' }
      ];
    }
  }
}