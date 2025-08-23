import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ButtonComponent } from '@components/ui/button.component';
import { CardComponent, CardContentComponent, CardHeaderComponent, CardTitleComponent } from '@components/ui/card.component';
import { BadgeComponent } from '@components/ui/badge.component';

@Component({
  selector: 'app-practice',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule, ButtonComponent, CardComponent, CardContentComponent, CardHeaderComponent, CardTitleComponent, BadgeComponent],
  template: `
    <div class="min-h-screen bg-gray-50">
      <!-- Navigation -->
      <nav class="bg-white shadow-sm border-b">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="flex justify-between h-16">
            <div class="flex items-center">
              <h1 class="text-xl font-semibold text-gray-900">AcePrep Practice</h1>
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
              <a routerLink="/profile">
                <app-button>Profile</app-button>
              </a>
            </div>
          </div>
        </div>
      </nav>

      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <!-- Progress Header -->
        <div class="mb-8">
          <h2 class="text-3xl font-bold text-gray-900 mb-2">Practice Questions</h2>
          <p class="text-lg text-gray-600">AI-powered practice with instant feedback and explanations</p>
        </div>

        <div class="flex gap-6 relative" [class]="chatbotSize === 'maximized' ? 'relative' : ''"">
          <!-- Main Question Area -->
          <div [class]="getMainContentClass() + ' transition-all duration-300'">
            <app-card class="mb-6">
              <app-card-header>
                <div class="flex items-center justify-between">
                  <app-card-title>Question {{ currentQuestion.number }} of {{ totalQuestions }}</app-card-title>
                  <div class="flex items-center space-x-4">
                    <app-badge [class]="getDifficultyClass(currentQuestion.difficulty)">
                      {{ currentQuestion.difficulty }}
                    </app-badge>
                    <app-badge variant="outline">{{ currentQuestion.subject }}</app-badge>
                  </div>
                  <div class="flex items-center space-x-2">
                    <!-- Report Question Button -->
                    <app-button variant="ghost" size="sm" (click)="openReportDialog()">
                      🚩
                    </app-button>
                  </div>
                </div>
                <div class="mt-2">
                  <div class="w-full bg-gray-200 rounded-full h-2">
                    <div class="bg-green-500 h-2 rounded-full transition-all duration-300" 
                         [style.width.%]="(currentQuestion.number / totalQuestions) * 100"></div>
                  </div>
                </div>
              </app-card-header>
              <app-card-content>
                <div class="mb-6">
                  <h3 class="text-xl font-semibold mb-4">{{ currentQuestion.question }}</h3>
                  <div class="space-y-3">
                    <button 
                      *ngFor="let option of currentQuestion.options; let i = index"
                      class="w-full text-left p-4 rounded-lg border transition-colors"
                      [class]="getOptionClass(i)"
                      (click)="selectAnswer(i)"
                      [disabled]="answered">
                      {{ ['A', 'B', 'C', 'D'][i] }}) {{ option }}
                    </button>
                  </div>
                </div>

                <!-- Action Buttons -->
                <div class="flex flex-wrap gap-3">
                  <app-button 
                    variant="secondary" 
                    (click)="showHint()"
                    [disabled]="answered">
                    💡 Ask for Hint
                  </app-button>
                  <app-button 
                    variant="secondary"
                    (click)="showExplanation()"
                    [disabled]="answered">
                    📖 Explain This Question
                  </app-button>
                  <app-button 
                    variant="secondary"
                    (click)="showSimilar()"
                    [disabled]="answered">
                    🔄 Show Similar Example
                  </app-button>
                  <app-button 
                    (click)="submitAnswer()"
                    [disabled]="selectedAnswer === null || answered"
                    class="ml-auto">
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
                  <p class="text-sm">{{ currentQuestion.explanation }}</p>
                </div>
              </app-card-content>
            </app-card>

            <!-- Navigation -->
            <div class="flex justify-between">
              <app-button 
                variant="outline"
                (click)="previousQuestion()"
                [disabled]="currentQuestion.number === 1">
                ← Previous
              </app-button>
              <app-button 
                (click)="nextQuestion()"
                [disabled]="currentQuestion.number === totalQuestions">
                Next →
              </app-button>
            </div>
          </div>

          <!-- AI Assistant Sidebar -->
          <div [class]="getChatbotContainerClass()">
            <!-- Minimized chatbot - just a floating button -->
            <app-button 
              *ngIf="chatbotSize === 'minimized'"
              (click)="setChatbotSize('normal')"
              class="w-12 h-12 rounded-full bg-blue-600 hover:bg-blue-700 shadow-lg">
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
                      (click)="setChatbotSize('minimized')">
                      ➖
                    </app-button>
                    <app-button 
                      *ngIf="chatbotSize === 'normal'"
                      variant="ghost" 
                      size="sm" 
                      (click)="setChatbotSize('maximized')">
                      ⛶
                    </app-button>
                    <app-button 
                      *ngIf="chatbotSize === 'maximized'"
                      variant="ghost" 
                      size="sm" 
                      (click)="setChatbotSize('normal')">
                      ✕
                    </app-button>
                  </div>
                </div>
              </app-card-header>
              <app-card-content class="flex-1 flex flex-col min-h-0">
                <div class="space-y-4 flex-1 flex flex-col">
                  <!-- Chat Messages -->
                  <div class="flex-1 overflow-y-auto bg-gray-50 rounded-lg p-3 min-h-[200px]">
                    <div *ngFor="let message of chatMessages" class="mb-3">
                      <div class="text-sm font-medium" [class]="message.sender === 'user' ? 'text-blue-600' : 'text-green-600'">
                        {{ message.sender === 'user' ? 'You' : 'AI Tutor' }}
                      </div>
                      <div class="text-sm text-gray-700">{{ message.text }}</div>
                    </div>
                  </div>

                  <!-- Chat Input -->
                  <div class="flex space-x-2">
                    <input 
                      [(ngModel)]="chatInput"
                      class="flex-1 px-3 py-2 border rounded-md text-sm"
                      placeholder="Ask me anything..."
                      (keyup.enter)="sendMessage()">
                    <app-button size="sm" (click)="sendMessage()">Send</app-button>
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
                    <span class="font-semibold">{{ timeSpent }}</span>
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
  `
})
export class PracticeComponent implements OnInit {
  currentQuestion = {
    number: 1,
    question: "Solve for x: 3x + 7 = 16",
    options: ["x = 3", "x = 5", "x = 7", "x = 9"],
    correct: 0,
    difficulty: "Easy",
    subject: "Algebra",
    explanation: "To solve 3x + 7 = 16, subtract 7 from both sides: 3x = 9, then divide by 3: x = 3."
  };

  totalQuestions = 10;
  selectedAnswer: number | null = null;
  answered = false;
  isCorrect = false;
  
  chatMessages = [
    { sender: 'ai', text: 'Hi! I\'m here to help you with practice questions. Feel free to ask for hints or explanations!' }
  ];
  chatInput = '';

  // Session stats
  accuracy = 85;
  timeSpent = '12:34';
  streak = 5;
  points = 150;

  // Chatbot layout state
  chatbotSize: 'normal' | 'minimized' | 'maximized' = 'normal';
  
  // Report question state
  reportDialogOpen = false;
  reportReason = '';
  reportDescription = '';

  ngOnInit() {
    // Initialize component
  }

  selectAnswer(index: number) {
    if (!this.answered) {
      this.selectedAnswer = index;
    }
  }

  submitAnswer() {
    if (this.selectedAnswer !== null) {
      this.answered = true;
      this.isCorrect = this.selectedAnswer === this.currentQuestion.correct;
    }
  }

  nextQuestion() {
    if (this.currentQuestion.number < this.totalQuestions) {
      this.currentQuestion.number++;
      this.resetQuestion();
    }
  }

  previousQuestion() {
    if (this.currentQuestion.number > 1) {
      this.currentQuestion.number--;
      this.resetQuestion();
    }
  }

  resetQuestion() {
    this.selectedAnswer = null;
    this.answered = false;
    this.isCorrect = false;
  }

  showHint() {
    this.chatMessages.push({
      sender: 'user',
      text: 'Can you give me a hint for this question?'
    });
    this.chatMessages.push({
      sender: 'ai',
      text: 'Start by isolating the term with x. What operation cancels out the +7?'
    });
  }

  showExplanation() {
    this.chatMessages.push({
      sender: 'user',
      text: 'Can you explain this question?'
    });
    this.chatMessages.push({
      sender: 'ai',
      text: 'This is a linear equation. The goal is to isolate x by using inverse operations.'
    });
  }

  showSimilar() {
    this.chatMessages.push({
      sender: 'user',
      text: 'Show me a similar example'
    });
    this.chatMessages.push({
      sender: 'ai',
      text: 'Here\'s a similar problem: 2x + 5 = 11. Can you solve this one?'
    });
  }

  sendMessage() {
    if (this.chatInput.trim()) {
      this.chatMessages.push({
        sender: 'user',
        text: this.chatInput
      });
      
      // Mock AI response
      setTimeout(() => {
        this.chatMessages.push({
          sender: 'ai',
          text: 'Great question! Let me help you understand this concept better.'
        });
      }, 1000);
      
      this.chatInput = '';
    }
  }

  getDifficultyClass(difficulty: string): string {
    switch (difficulty.toLowerCase()) {
      case 'easy': return 'bg-green-100 text-green-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      case 'hard': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  }

  getOptionClass(index: number): string {
    if (!this.answered) {
      return this.selectedAnswer === index ? 'border-blue-500 bg-blue-50' : 'border-gray-300 hover:bg-gray-50';
    }
    
    if (index === this.currentQuestion.correct) {
      return 'border-green-500 bg-green-50';
    } else if (index === this.selectedAnswer) {
      return 'border-red-500 bg-red-50';
    }
    return 'border-gray-300 bg-gray-50';
  }

  getFeedbackClass(): string {
    return this.isCorrect ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200';
  }
}