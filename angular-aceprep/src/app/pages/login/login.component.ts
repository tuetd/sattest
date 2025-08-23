import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';

import { DataService } from '@services/data.service';
import { ButtonComponent } from '@components/ui/button.component';
import { CardComponent, CardContentComponent, CardHeaderComponent, CardTitleComponent } from '@components/ui/card.component';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    CommonModule, 
    ReactiveFormsModule,
    RouterModule, 
    ButtonComponent, 
    CardComponent, 
    CardContentComponent, 
    CardHeaderComponent, 
    CardTitleComponent
  ],
  template: `
    <div class="min-h-screen bg-gradient-to-b from-blue-200 to-blue-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div class="max-w-md w-full space-y-8">
        <div class="text-center">
          <h1 class="text-3xl font-bold text-gray-900 mb-2">AcePrep</h1>
          <h2 class="text-2xl font-bold text-gray-900 mb-2">Welcome Back</h2>
          <p class="text-gray-600">Continue your journey with AI-powered learning</p>
        </div>

        <app-card>
          <app-card-content class="p-8">
            <form [formGroup]="loginForm" (ngSubmit)="onSubmit()">
              <div class="space-y-6">
                <div>
                  <label for="email" class="block text-sm font-medium text-gray-700 mb-2">
                    Email address
                  </label>
                  <input
                    id="email"
                    type="email"
                    formControlName="email"
                    class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="Enter your email"
                    data-testid="input-email"
                  />
                  <div *ngIf="loginForm.get('email')?.touched && loginForm.get('email')?.errors?.['required']" 
                       class="text-red-500 text-sm mt-1">
                    Email is required
                  </div>
                  <div *ngIf="loginForm.get('email')?.touched && loginForm.get('email')?.errors?.['email']" 
                       class="text-red-500 text-sm mt-1">
                    Please enter a valid email
                  </div>
                </div>

                <div>
                  <label for="password" class="block text-sm font-medium text-gray-700 mb-2">
                    Password
                  </label>
                  <input
                    id="password"
                    type="password"
                    formControlName="password"
                    class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="Enter your password"
                    data-testid="input-password"
                  />
                  <div *ngIf="loginForm.get('password')?.touched && loginForm.get('password')?.errors?.['required']" 
                       class="text-red-500 text-sm mt-1">
                    Password is required
                  </div>
                </div>

                <div *ngIf="errorMessage" class="text-red-500 text-sm">
                  {{ errorMessage }}
                </div>

                <app-button 
                  type="submit" 
                  [disabled]="isLoading || loginForm.invalid"
                  class="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4"
                  data-testid="button-login">
                  <span *ngIf="!isLoading">Sign In</span>
                  <span *ngIf="isLoading" class="flex items-center justify-center">
                    <div class="loading-spinner mr-2"></div>
                    Signing in...
                  </span>
                </app-button>

                <div class="text-center">
                  <p class="text-gray-600">
                    Don't have an account? 
                    <a routerLink="/signup" class="text-blue-600 hover:text-blue-500 font-medium" data-testid="link-signup">
                      Sign up here
                    </a>
                  </p>
                </div>
              </div>
            </form>
          </app-card-content>
        </app-card>

        <!-- Demo Features -->
        <div class="text-center text-sm text-gray-600">
          <p>Demo credentials: any email and password will work</p>
        </div>
      </div>
    </div>
  `,
  styles: []
})
export class LoginComponent {
  loginForm: FormGroup;
  isLoading = false;
  errorMessage = '';

  constructor(
    private fb: FormBuilder,
    private dataService: DataService,
    private router: Router
  ) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required]
    });
  }

  async onSubmit() {
    if (this.loginForm.valid) {
      this.isLoading = true;
      this.errorMessage = '';

      const { email, password } = this.loginForm.value;
      
      this.dataService.login(email, password).subscribe({
        next: (result) => {
          this.isLoading = false;
          if (result.success) {
            this.router.navigate(['/dashboard']);
          } else {
            this.errorMessage = result.error || 'Login failed';
          }
        },
        error: () => {
          this.isLoading = false;
          this.errorMessage = 'An error occurred. Please try again.';
        }
      });
    }
  }
}