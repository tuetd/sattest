import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';

import { DataService } from '@services/data.service';
import { ButtonComponent } from '@components/ui/button.component';
import { CardComponent, CardContentComponent, CardHeaderComponent, CardTitleComponent } from '@components/ui/card.component';

@Component({
  selector: 'app-signup',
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
          <h2 class="text-2xl font-bold text-gray-900 mb-2">Create Your Account</h2>
          <p class="text-gray-600">Start your learning journey today</p>
        </div>

        <app-card>
          <app-card-content class="p-8">
            <form [formGroup]="signupForm" (ngSubmit)="onSubmit()">
              <div class="space-y-6">
                <div class="grid grid-cols-2 gap-4">
                  <div>
                    <label for="firstName" class="block text-sm font-medium text-gray-700 mb-2">
                      First Name
                    </label>
                    <input
                      id="firstName"
                      type="text"
                      formControlName="firstName"
                      class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="First name"
                      data-testid="input-firstName"
                    />
                    <div *ngIf="signupForm.get('firstName')?.touched && signupForm.get('firstName')?.errors?.['required']" 
                         class="text-red-500 text-sm mt-1">
                      First name is required
                    </div>
                  </div>

                  <div>
                    <label for="lastName" class="block text-sm font-medium text-gray-700 mb-2">
                      Last Name
                    </label>
                    <input
                      id="lastName"
                      type="text"
                      formControlName="lastName"
                      class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Last name"
                      data-testid="input-lastName"
                    />
                    <div *ngIf="signupForm.get('lastName')?.touched && signupForm.get('lastName')?.errors?.['required']" 
                         class="text-red-500 text-sm mt-1">
                      Last name is required
                    </div>
                  </div>
                </div>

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
                  <div *ngIf="signupForm.get('email')?.touched && signupForm.get('email')?.errors?.['required']" 
                       class="text-red-500 text-sm mt-1">
                    Email is required
                  </div>
                  <div *ngIf="signupForm.get('email')?.touched && signupForm.get('email')?.errors?.['email']" 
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
                    placeholder="Create a password"
                    data-testid="input-password"
                  />
                  <div *ngIf="signupForm.get('password')?.touched && signupForm.get('password')?.errors?.['required']" 
                       class="text-red-500 text-sm mt-1">
                    Password is required
                  </div>
                  <div *ngIf="signupForm.get('password')?.touched && signupForm.get('password')?.errors?.['minlength']" 
                       class="text-red-500 text-sm mt-1">
                    Password must be at least 6 characters
                  </div>
                </div>

                <div>
                  <label for="grade" class="block text-sm font-medium text-gray-700 mb-2">
                    Grade Level
                  </label>
                  <select
                    id="grade"
                    formControlName="grade"
                    class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    data-testid="select-grade">
                    <option value="">Select your grade</option>
                    <option value="9">9th Grade</option>
                    <option value="10">10th Grade</option>
                    <option value="11">11th Grade</option>
                    <option value="12">12th Grade</option>
                    <option value="college">College</option>
                    <option value="other">Other</option>
                  </select>
                  <div *ngIf="signupForm.get('grade')?.touched && signupForm.get('grade')?.errors?.['required']" 
                       class="text-red-500 text-sm mt-1">
                    Please select your grade level
                  </div>
                </div>

                <div *ngIf="errorMessage" class="text-red-500 text-sm">
                  {{ errorMessage }}
                </div>

                <app-button 
                  type="submit" 
                  [disabled]="isLoading || signupForm.invalid"
                  class="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4"
                  data-testid="button-signup">
                  <span *ngIf="!isLoading">Create Account</span>
                  <span *ngIf="isLoading" class="flex items-center justify-center">
                    <div class="loading-spinner mr-2"></div>
                    Creating account...
                  </span>
                </app-button>

                <div class="text-center">
                  <p class="text-gray-600">
                    Already have an account? 
                    <a routerLink="/login" class="text-blue-600 hover:text-blue-500 font-medium" data-testid="link-login">
                      Sign in here
                    </a>
                  </p>
                </div>
              </div>
            </form>
          </app-card-content>
        </app-card>

        <!-- Features Preview -->
        <div class="text-center">
          <div class="grid grid-cols-3 gap-4 text-sm text-gray-600">
            <div>
              <div class="font-medium">Expert-Verified Learning Resources</div>
            </div>
            <div>
              <div class="font-medium">AI-Powered Tutoring</div>
            </div>
            <div>
              <div class="font-medium">Personalized Study Plans</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: []
})
export class SignupComponent {
  signupForm: FormGroup;
  isLoading = false;
  errorMessage = '';

  constructor(
    private fb: FormBuilder,
    private dataService: DataService,
    private router: Router
  ) {
    this.signupForm = this.fb.group({
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      grade: ['', Validators.required]
    });
  }

  async onSubmit() {
    if (this.signupForm.valid) {
      this.isLoading = true;
      this.errorMessage = '';

      const userData = this.signupForm.value;
      
      this.dataService.signup(userData).subscribe({
        next: (result) => {
          this.isLoading = false;
          if (result.success) {
            this.router.navigate(['/dashboard']);
          } else {
            this.errorMessage = result.error || 'Signup failed';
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