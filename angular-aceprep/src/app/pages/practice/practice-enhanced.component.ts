import { Component, OnInit, OnDestroy, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { Observable, Subject, interval, takeUntil, BehaviorSubject } from 'rxjs';

// UI Components - these would need to be created to match shadcn/ui
import { ButtonComponent } from '../../components/ui/button.component';
import { CardComponent, CardContentComponent, CardHeaderComponent, CardTitleComponent } from '../../components/ui/card.component';
import { BadgeComponent } from '../../components/ui/badge.component';
import { SelectComponent } from '../../components/ui/select.component';
import { CheckboxComponent } from '../../components/ui/checkbox.component';
import { InputComponent } from '../../components/ui/input.component';
import { TextareaComponent } from '../../components/ui/textarea.component';
import { ProgressComponent } from '../../components/ui/progress.component';
import { SeparatorComponent } from '../../components/ui/separator.component';
import { DialogComponent } from '../../components/ui/dialog.component';

interface ChatMessage {
  id: string;
  type: 'user' | 'ai';
  content: string;
  timestamp: Date;
}

interface Question {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  subject: string;
  category: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
}

interface GeneratedExample {
  question: string;
  solution: string;
  hint: string;
}

@Component({
  selector: 'app-practice-enhanced',
  standalone: true,
  imports: [
    CommonModule, 
    RouterModule, 
    FormsModule, 
    ReactiveFormsModule,
    ButtonComponent,
    CardComponent,
    CardContentComponent,
    CardHeaderComponent,
    CardTitleComponent,
    BadgeComponent,
    SelectComponent,
    CheckboxComponent,
    InputComponent,
    TextareaComponent,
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
              <h1 class="text-xl font-semibold text-edu-gray-800">AcePrep Practice</h1>
            </div>
            <div class="flex items-center space-x-4">
              <a routerLink="/dashboard">
                <app-button variant="ghost">Dashboard</app-button>
              </a>
              <a routerLink="/courses">
                <app-button variant="ghost">Courses</app-button>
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
        <!-- Header Section -->
        <div class="mb-8">
          <h2 class="text-3xl font-bold text-edu-gray-800 mb-2">Custom Practice Generator</h2>
          <p class="text-lg text-edu-gray-600">AI-powered practice with instant feedback and explanations</p>
        </div>

        <!-- Custom Practice Generator -->
        <app-card class="mb-8">
          <app-card-header>
            <div class="flex items-center justify-between">
              <app-card-title>🎯 Custom Practice Generator</app-card-title>
              <app-button 
                variant="ghost" 
                size="sm" 
                (click)="toggleGeneratorVisibility()"
                data-testid="toggle-generator">
                <span class="mr-2">⚙️</span>
                {{ showGenerator ? 'Hide Options' : 'Show Options' }}
              </app-button>
            </div>
          </app-card-header>
          <app-card-content *ngIf="showGenerator">
            <div class="space-y-4 p-4 bg-edu-gray-50 rounded-lg">
              <div class="grid md:grid-cols-4 gap-4">
                <!-- Subject Selection -->
                <div>
                  <label class="text-sm font-medium text-edu-gray-600 mb-2 block">Subject</label>
                  <select 
                    [(ngModel)]="selectedSubject" 
                    class="w-full px-3 py-2 border border-edu-gray-200 rounded-md"
                    data-testid="select-subject">
                    <option *ngFor="let subject of subjects" [value]="subject.id">{{ subject.name }}</option>
                  </select>
                </div>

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

                <!-- Difficulty Selection -->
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
                (click)="generateCustomPractice()" 
                class="w-full bg-edu-green hover:bg-green-700 text-white"
                [disabled]="isGenerating"
                data-testid="generate-practice">
                <span class="mr-2">🎯</span>
                {{ isGenerating ? 'Generating...' : 'Generate Custom Practice' }}
              </app-button>
            </div>
          </app-card-content>
        </app-card>

        <!-- Practice Session -->
        <div *ngIf="questions.length > 0" class="flex gap-6 relative" 
             [class]="chatbotSize === 'maximized' ? 'relative' : ''">
          
          <!-- Main Question Area -->
          <div [class]="getMainContentClass() + ' transition-all duration-300'">
            <app-card class="mb-6">
              <!-- Question Header -->
              <app-card-header>
                <div class="flex items-center justify-between">
                  <app-card-title>Question {{ currentQuestionIndex + 1 }} of {{ questions.length }}</app-card-title>
                  <div class="flex items-center space-x-4">
                    <app-badge [class]="getDifficultyClass(currentQuestion?.difficulty || 'Easy')">
                      {{ currentQuestion?.difficulty }}
                    </app-badge>
                    <app-badge variant="outline">{{ currentQuestion?.subject }}</app-badge>
                  </div>
                  <div class="flex items-center space-x-2">
                    <!-- Timer Display -->
                    <div class="flex items-center space-x-1 text-sm text-edu-gray-600">
                      <span>⏱️</span>
                      <span>{{ formatTime(questionTimer) }}</span>
                    </div>
                    <!-- Bookmark Button -->
                    <app-button 
                      variant="ghost" 
                      size="sm" 
                      (click)="toggleBookmark()"
                      [title]="bookmarkedQuestions.has(currentQuestion?.id || '') ? 'Remove bookmark' : 'Bookmark question'"
                      data-testid="bookmark-question">
                      {{ bookmarkedQuestions.has(currentQuestion?.id || '') ? '🔖' : '📑' }}
                    </app-button>
                    <!-- Report Question Button -->
                    <app-button 
                      variant="ghost" 
                      size="sm" 
                      (click)="openReportDialog()"
                      data-testid="report-question">
                      🚩
                    </app-button>
                  </div>
                </div>
                <!-- Progress Bar -->
                <div class="mt-2">
                  <div class="w-full bg-edu-gray-200 rounded-full h-2">
                    <div class="bg-edu-blue h-2 rounded-full transition-all duration-300" 
                         [style.width.%]="((currentQuestionIndex + 1) / questions.length) * 100"></div>
                  </div>
                </div>
              </app-card-header>

              <app-card-content>
                <!-- Question Content -->
                <div class="mb-6">
                  <h3 class="text-xl font-semibold mb-4">{{ currentQuestion?.question }}</h3>
                  <div class="space-y-3">
                    <button 
                      *ngFor="let option of currentQuestion?.options; let i = index"
                      class="w-full text-left p-4 rounded-lg border transition-colors"
                      [class]="getOptionClass(i)"
                      (click)="selectAnswer(i)"
                      [disabled]="answered"
                      [attr.data-testid]="'option-' + i">
                      {{ ['A', 'B', 'C', 'D'][i] }}) {{ option }}
                    </button>
                  </div>
                </div>

                <!-- Action Buttons -->
                <div class="flex flex-wrap gap-3">
                  <app-button 
                    variant="secondary" 
                    (click)="askForHint()"
                    [disabled]="answered"
                    data-testid="hint-button">
                    💡 Ask for Hint
                  </app-button>
                  <app-button 
                    variant="secondary"
                    (click)="explainQuestion()"
                    [disabled]="answered"
                    data-testid="explain-button">
                    📖 Explain This Question
                  </app-button>
                  <app-button 
                    variant="secondary"
                    (click)="generateSimilarExample()"
                    [disabled]="answered"
                    data-testid="similar-button">
                    🔄 Show Similar Example
                  </app-button>
                  <app-button 
                    (click)="submitAnswer()"
                    [disabled]="selectedAnswer === null || answered"
                    class="ml-auto bg-edu-blue hover:bg-blue-700 text-white"
                    data-testid="submit-answer">
                    Submit Answer
                  </app-button>
                </div>

                <!-- Feedback Section -->
                <div *ngIf="answered" class="mt-6 p-4 rounded-lg" [class]="getFeedbackClass()">
                  <div class="flex items-center mb-2">
                    <span class="text-lg font-semibold">
                      {{ isCorrect ? '✅ Correct!' : '❌ Incorrect' }}
                    </span>
                    <span class="ml-2 text-sm opacity-75">
                      {{ isCorrect ? '+10 points' : 'Try again next time' }}
                    </span>
                  </div>
                  <p class="text-sm">{{ currentQuestion?.explanation }}</p>
                </div>
              </app-card-content>
            </app-card>

            <!-- Navigation -->
            <div class="flex justify-between">
              <app-button 
                variant="outline"
                (click)="previousQuestion()"
                [disabled]="currentQuestionIndex === 0"
                data-testid="previous-question">
                ← Previous
              </app-button>
              <app-button 
                (click)="nextQuestion()"
                [disabled]="currentQuestionIndex === questions.length - 1"
                data-testid="next-question">
                Next →
              </app-button>
            </div>
          </div>

          <!-- AI Assistant Chatbot -->
          <div [class]="getChatbotContainerClass()">
            <!-- Minimized chatbot - floating button -->
            <app-button 
              *ngIf="chatbotSize === 'minimized'"
              (click)="setChatbotSize('normal')"
              class="fixed bottom-6 right-6 w-14 h-14 rounded-full bg-edu-blue hover:bg-blue-700 text-white shadow-lg z-50"
              data-testid="open-chatbot">
              💬
            </app-button>

            <!-- Normal or maximized chatbot -->
            <div *ngIf="chatbotSize !== 'minimized'" [class]="chatbotSize === 'normal' ? 'w-full h-full' : 'w-full h-full'">
              <app-card class="flex flex-col h-full">
                <app-card-header class="pb-3">
                  <div class="flex items-center justify-between">
                    <app-card-title class="text-lg flex items-center">
                      💬 AI Tutor
                    </app-card-title>
                    <div class="flex items-center space-x-1">
                      <app-button 
                        *ngIf="chatbotSize === 'normal'"
                        variant="ghost" 
                        size="sm" 
                        (click)="setChatbotSize('minimized')"
                        data-testid="minimize-chatbot">
                        ➖
                      </app-button>
                      <app-button 
                        *ngIf="chatbotSize === 'normal'"
                        variant="ghost" 
                        size="sm" 
                        (click)="setChatbotSize('maximized')"
                        data-testid="maximize-chatbot">
                        ⛶
                      </app-button>
                      <app-button 
                        *ngIf="chatbotSize === 'maximized'"
                        variant="ghost" 
                        size="sm" 
                        (click)="setChatbotSize('normal')"
                        data-testid="close-chatbot">
                        ✕
                      </app-button>
                    </div>
                  </div>
                </app-card-header>
                
                <app-card-content class="flex-1 flex flex-col min-h-0">
                  <div class="space-y-4 flex-1 flex flex-col">
                    <!-- Chat Messages -->
                    <div class="flex-1 overflow-y-auto bg-edu-gray-50 rounded-lg p-3 min-h-[200px]" 
                         #chatContainer data-testid="chat-messages">
                      <div *ngFor="let message of chatMessages" class="mb-3">
                        <div class="text-sm font-medium" 
                             [class]="message.type === 'user' ? 'text-edu-blue' : 'text-edu-green'">
                          {{ message.type === 'user' ? 'You' : 'AI Tutor' }}
                        </div>
                        <div class="text-sm text-edu-gray-700" [innerHTML]="message.content"></div>
                      </div>
                    </div>

                    <!-- Chat Input -->
                    <div class="flex space-x-2">
                      <input 
                        [(ngModel)]="chatInput"
                        class="flex-1 px-3 py-2 border border-edu-gray-200 rounded-md text-sm"
                        placeholder="Ask me anything..."
                        (keyup.enter)="sendMessage()"
                        data-testid="chat-input">
                      <app-button 
                        size="sm" 
                        (click)="sendMessage()"
                        [disabled]="isSendingMessage"
                        data-testid="send-message">
                        {{ isSendingMessage ? '...' : 'Send' }}
                      </app-button>
                    </div>
                  </div>
                </app-card-content>
              </app-card>

              <!-- Practice Stats -->
              <app-card class="mt-6">
                <app-card-header>
                  <app-card-title>Session Stats</app-card-title>
                </app-card-header>
                <app-card-content>
                  <div class="space-y-3">
                    <div class="flex justify-between">
                      <span>Accuracy</span>
                      <span class="font-semibold">{{ accuracy }}%</span>
                    </div>
                    <div class="flex justify-between">
                      <span>Time Spent</span>
                      <span class="font-semibold">{{ formatTime(totalTimeSpent) }}</span>
                    </div>
                    <div class="flex justify-between">
                      <span>Streak</span>
                      <span class="font-semibold">{{ streak }}</span>
                    </div>
                    <div class="flex justify-between">
                      <span>Points</span>
                      <span class="font-semibold">{{ points }}</span>
                    </div>
                  </div>
                </app-card-content>
              </app-card>
            </div>
          </div>
        </div>
      </div>

      <!-- Report Question Dialog -->
      <div *ngIf="showReportDialog" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        <div class="bg-white rounded-lg p-6 w-full max-w-md">
          <h3 class="text-lg font-semibold mb-4">Report Question</h3>
          <div class="space-y-4">
            <div>
              <label class="block text-sm font-medium mb-2">Reason for reporting:</label>
              <select [(ngModel)]="reportReason" class="w-full px-3 py-2 border rounded-md">
                <option value="">Select a reason</option>
                <option value="incorrect_answer">Incorrect Answer</option>
                <option value="unclear_question">Unclear Question</option>
                <option value="wrong_difficulty">Wrong Difficulty Level</option>
                <option value="technical_issue">Technical Issue</option>
                <option value="other">Other</option>
              </select>
            </div>
            <div>
              <label class="block text-sm font-medium mb-2">Additional details:</label>
              <textarea 
                [(ngModel)]="reportDescription" 
                class="w-full px-3 py-2 border rounded-md" 
                rows="3"
                placeholder="Please provide more details..."></textarea>
            </div>
          </div>
          <div class="flex justify-end space-x-3 mt-6">
            <app-button variant="outline" (click)="closeReportDialog()">Cancel</app-button>
            <app-button (click)="submitReport()" [disabled]="!reportReason">Submit Report</app-button>
          </div>
        </div>
      </div>
    </div>
  `
})
export class PracticeEnhancedComponent implements OnInit, OnDestroy {
  private destroy$ = new Subject<void>();
  private http = inject(HttpClient);
  private fb = inject(FormBuilder);

  // State Management
  selectedSubject = 'algebra';
  selectedCategory = 'all';
  selectedDifficulties: string[] = [];
  questionCount = 10;
  showGenerator = false;
  showDifficultyDropdown = false;
  isGenerating = false;

  // Questions and Practice State
  questions: Question[] = [];
  currentQuestionIndex = 0;
  selectedAnswer: number | null = null;
  answered = false;
  isCorrect = false;

  // Timer State
  questionTimer = 0;
  totalTimeSpent = 0;
  private timerSubscription?: any;

  // Chatbot State
  chatbotSize: 'normal' | 'minimized' | 'maximized' = 'normal';
  chatMessages: ChatMessage[] = [
    {
      id: '1',
      type: 'ai',
      content: 'Hi! I\'m here to help you with practice questions. Feel free to ask for hints or explanations!',
      timestamp: new Date()
    }
  ];
  chatInput = '';
  isSendingMessage = false;

  // Session Stats
  accuracy = 0;
  streak = 0;
  points = 0;
  correctAnswers = 0;
  totalAnswered = 0;

  // Bookmarked Questions
  bookmarkedQuestions = new Set<string>();

  // Report Dialog
  showReportDialog = false;
  reportReason = '';
  reportDescription = '';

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

  ngOnInit() {
    this.startTimer();
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
    this.stopTimer();
  }

  get currentQuestion(): Question | undefined {
    return this.questions[this.currentQuestionIndex];
  }

  // Generator Methods
  toggleGeneratorVisibility() {
    this.showGenerator = !this.showGenerator;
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

  generateCustomPractice() {
    if (this.selectedDifficulties.length === 0) {
      alert('Please select at least one difficulty level');
      return;
    }

    this.isGenerating = true;
    
    // Simulate API call
    setTimeout(() => {
      this.questions = this.generateMockQuestions();
      this.currentQuestionIndex = 0;
      this.resetQuestion();
      this.resetStats();
      this.isGenerating = false;
      this.showGenerator = false;
    }, 1500);
  }

  private generateMockQuestions(): Question[] {
    const mockQuestions: Question[] = [
      {
        id: '1',
        question: 'Solve for x: 3x + 7 = 16',
        options: ['x = 3', 'x = 5', 'x = 7', 'x = 9'],
        correctAnswer: 0,
        explanation: 'To solve 3x + 7 = 16, subtract 7 from both sides: 3x = 9, then divide by 3: x = 3.',
        subject: this.selectedSubject,
        category: this.selectedCategory,
        difficulty: this.selectedDifficulties[0] as any
      },
      {
        id: '2',
        question: 'What is the slope of the line passing through points (2, 3) and (4, 7)?',
        options: ['2', '3', '4', '1/2'],
        correctAnswer: 0,
        explanation: 'Using the slope formula: m = (y₂ - y₁)/(x₂ - x₁) = (7 - 3)/(4 - 2) = 4/2 = 2.',
        subject: this.selectedSubject,
        category: this.selectedCategory,
        difficulty: this.selectedDifficulties[0] as any
      }
    ];
    
    return mockQuestions.slice(0, this.questionCount);
  }

  // Question Navigation
  selectAnswer(index: number) {
    if (!this.answered) {
      this.selectedAnswer = index;
    }
  }

  submitAnswer() {
    if (this.selectedAnswer !== null && this.currentQuestion) {
      this.answered = true;
      this.isCorrect = this.selectedAnswer === this.currentQuestion.correctAnswer;
      
      this.totalAnswered++;
      if (this.isCorrect) {
        this.correctAnswers++;
        this.streak++;
        this.points += 10;
      } else {
        this.streak = 0;
      }
      
      this.updateAccuracy();
    }
  }

  nextQuestion() {
    if (this.currentQuestionIndex < this.questions.length - 1) {
      this.currentQuestionIndex++;
      this.resetQuestion();
      this.resetQuestionTimer();
    }
  }

  previousQuestion() {
    if (this.currentQuestionIndex > 0) {
      this.currentQuestionIndex--;
      this.resetQuestion();
      this.resetQuestionTimer();
    }
  }

  resetQuestion() {
    this.selectedAnswer = null;
    this.answered = false;
    this.isCorrect = false;
  }

  // AI Chatbot Methods
  askForHint() {
    this.addChatMessage('user', 'Can you give me a hint for this question?');
    this.addChatMessage('ai', 'Start by identifying what operation will help isolate the variable. What would cancel out the constant term?');
  }

  explainQuestion() {
    this.addChatMessage('user', 'Can you explain this question?');
    this.addChatMessage('ai', 'This is a linear equation problem. The goal is to isolate the variable x using inverse operations.');
  }

  generateSimilarExample() {
    this.addChatMessage('user', 'Show me a similar example');
    this.addChatMessage('ai', 'Here\'s a similar problem: 2x + 5 = 11. Try solving this step by step using the same method.');
  }

  sendMessage() {
    if (this.chatInput.trim() && !this.isSendingMessage) {
      this.isSendingMessage = true;
      this.addChatMessage('user', this.chatInput);
      
      // Simulate AI response
      setTimeout(() => {
        this.addChatMessage('ai', 'Great question! Let me help you understand this concept better.');
        this.isSendingMessage = false;
      }, 1000);
      
      this.chatInput = '';
    }
  }

  private addChatMessage(type: 'user' | 'ai', content: string) {
    this.chatMessages.push({
      id: Date.now().toString(),
      type,
      content,
      timestamp: new Date()
    });
  }

  setChatbotSize(size: 'normal' | 'minimized' | 'maximized') {
    this.chatbotSize = size;
  }

  // Timer Methods
  private startTimer() {
    this.timerSubscription = interval(1000)
      .pipe(takeUntil(this.destroy$))
      .subscribe(() => {
        this.questionTimer++;
        this.totalTimeSpent++;
      });
  }

  private stopTimer() {
    if (this.timerSubscription) {
      this.timerSubscription.unsubscribe();
    }
  }

  private resetQuestionTimer() {
    this.questionTimer = 0;
  }

  formatTime(seconds: number): string {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  }

  // Bookmark Methods
  toggleBookmark() {
    if (this.currentQuestion) {
      if (this.bookmarkedQuestions.has(this.currentQuestion.id)) {
        this.bookmarkedQuestions.delete(this.currentQuestion.id);
      } else {
        this.bookmarkedQuestions.add(this.currentQuestion.id);
      }
    }
  }

  // Report Methods
  openReportDialog() {
    this.showReportDialog = true;
  }

  closeReportDialog() {
    this.showReportDialog = false;
    this.reportReason = '';
    this.reportDescription = '';
  }

  submitReport() {
    console.log('Report submitted:', {
      questionId: this.currentQuestion?.id,
      reason: this.reportReason,
      description: this.reportDescription
    });
    this.closeReportDialog();
  }

  // Utility Methods
  getDifficultyClass(difficulty: string): string {
    switch (difficulty.toLowerCase()) {
      case 'easy': return 'bg-edu-green-light text-edu-green';
      case 'medium': return 'bg-edu-warning-light text-edu-warning';
      case 'hard': return 'bg-red-100 text-red-800';
      default: return 'bg-edu-gray-100 text-edu-gray-800';
    }
  }

  getOptionClass(index: number): string {
    if (!this.answered) {
      return this.selectedAnswer === index 
        ? 'border-edu-blue bg-edu-blue-light' 
        : 'border-edu-gray-200 hover:bg-edu-gray-50';
    }
    
    if (this.currentQuestion && index === this.currentQuestion.correctAnswer) {
      return 'border-edu-green bg-edu-green-light';
    } else if (index === this.selectedAnswer) {
      return 'border-red-500 bg-red-50';
    }
    return 'border-edu-gray-200 bg-edu-gray-50';
  }

  getFeedbackClass(): string {
    return this.isCorrect 
      ? 'bg-edu-green-light border-edu-green' 
      : 'bg-red-50 border-red-200';
  }

  getMainContentClass(): string {
    switch (this.chatbotSize) {
      case 'minimized': return 'flex-1';
      case 'maximized': return 'w-1/2';
      default: return 'flex-1 pr-6';
    }
  }

  getChatbotContainerClass(): string {
    switch (this.chatbotSize) {
      case 'minimized': return 'fixed bottom-6 right-6 z-50';
      case 'maximized': return 'w-1/2 h-screen sticky top-0';
      default: return 'w-80 h-fit sticky top-6';
    }
  }

  private updateAccuracy() {
    this.accuracy = this.totalAnswered > 0 
      ? Math.round((this.correctAnswers / this.totalAnswered) * 100) 
      : 0;
  }

  private resetStats() {
    this.correctAnswers = 0;
    this.totalAnswered = 0;
    this.accuracy = 0;
    this.streak = 0;
    this.points = 0;
    this.totalTimeSpent = 0;
    this.questionTimer = 0;
  }
}