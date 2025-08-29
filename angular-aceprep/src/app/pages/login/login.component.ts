import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';

import { ButtonComponent } from '../../components/ui/button.component';
import { InputComponent } from '../../components/ui/input.component';
import { CardComponent, CardContentComponent, CardHeaderComponent, CardTitleComponent } from '../../components/ui/card.component';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    FormsModule,
    ReactiveFormsModule,
    ButtonComponent,
    InputComponent,
    CardComponent,
    CardContentComponent,
    CardHeaderComponent,
    CardTitleComponent
  ],
  template: `
    <div class="min-h-screen bg-edu-cream flex items-center justify-center px-4">
      <div class="max-w-md w-full space-y-8">
        
        <!-- Header -->
        <div class="text-center">
          <div class="flex items-center justify-center space-x-2 mb-8">
            <div class="bg-edu-blue rounded-lg p-2">
              <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 14l9-5-9-5-9 5 9 5z"/>
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z"/>
              </svg>
            </div>
            <span class="text-2xl font-bold text-edu-gray-800">AcePrep</span>
          </div>
          <h2 class="text-3xl font-bold text-edu-gray-800">Welcome Back</h2>
          <p class="mt-2 text-edu-gray-600">Sign in to continue your learning journey</p>
        </div>

        <!-- Quick Demo Access -->
        <div class="bg-edu-blue/10 border border-edu-blue/20 rounded-lg p-4 text-center">
          <p class="text-sm text-edu-gray-700 mb-3">Want to explore the application?</p>
          <app-button 
            (click)="quickDemoLogin()" 
            [disabled]="isLoading"
            class="w-full bg-edu-green hover:bg-green-600"
          >
            {{isLoading ? 'Signing in...' : 'Quick Demo Login'}}
          </app-button>
          <p class="text-xs text-edu-gray-500 mt-2">Instant access to all features</p>
        </div>

        <!-- Login Form -->
        <app-card class="bg-white">
          <app-card-header>
            <app-card-title class="text-center">Sign In</app-card-title>
          </app-card-header>
          <app-card-content>
            <form [formGroup]="loginForm" (ngSubmit)="onSubmit()" class="space-y-6">
              
              <div>
                <label for="email" class="block text-sm font-medium text-edu-gray-700 mb-2">
                  Email Address
                </label>
                <app-input
                  type="email"
                  placeholder="Enter your email"
                  formControlName="email"
                  class="w-full"
                />
                <div *ngIf="loginForm.get('email')?.invalid && loginForm.get('email')?.touched" 
                     class="text-red-500 text-sm mt-1">
                  Please enter a valid email address
                </div>
              </div>

              <div>
                <label for="password" class="block text-sm font-medium text-edu-gray-700 mb-2">
                  Password
                </label>
                <app-input
                  type="password"
                  placeholder="Enter your password"
                  formControlName="password"
                  class="w-full"
                />
                <div *ngIf="loginForm.get('password')?.invalid && loginForm.get('password')?.touched" 
                     class="text-red-500 text-sm mt-1">
                  Password is required
                </div>
              </div>

              <app-button 
                type="submit" 
                [disabled]="loginForm.invalid || isLoading"
                class="w-full bg-edu-blue hover:bg-blue-700"
              >
                {{isLoading ? 'Signing in...' : 'Sign In'}}
              </app-button>

            </form>

            <!-- Demo Credentials -->
            <div class="mt-6 p-4 bg-edu-pearl rounded-lg">
              <p class="text-sm font-medium text-edu-gray-700 mb-2">Demo Credentials:</p>
              <p class="text-sm text-edu-gray-600">Email: sarah.chen@email.com</p>
              <p class="text-sm text-edu-gray-600">Password: any password works</p>
            </div>

            <div class="mt-6 text-center">
              <p class="text-sm text-edu-gray-600">
                Don't have an account? 
                <a routerLink="/signup" class="font-medium text-edu-blue hover:text-blue-700">
                  Sign up here
                </a>
              </p>
            </div>
          </app-card-content>
        </app-card>

      </div>
    </div>
  `,
  styles: [`
    :host {
      display: block;
    }
  `]
})
export class LoginComponent {
  private fb = inject(FormBuilder);
  private authService = inject(AuthService);
  private router = inject(Router);

  loginForm: FormGroup;
  isLoading = false;

  constructor() {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required]]
    });
  }

  onSubmit() {
    if (this.loginForm.valid) {
      this.isLoading = true;
      const { email, password } = this.loginForm.value;
      
      this.authService.login(email, password).subscribe({
        next: (success) => {
          if (success) {
            this.router.navigate(['/dashboard']);
          }
          this.isLoading = false;
        },
        error: () => {
          this.isLoading = false;
        }
      });
    }
  }

  quickDemoLogin() {
    this.isLoading = true;
    this.authService.quickLogin();
    
    // Navigate after a brief delay
    setTimeout(() => {
      this.router.navigate(['/dashboard']);
      this.isLoading = false;
    }, 1000);
  }
}