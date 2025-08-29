import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

interface User {
  id: string;
  name: string;
  email: string;
  grade: string;
  targetScore: number;
  profileImage?: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private currentUserSubject = new BehaviorSubject<User | null>(null);
  public currentUser$ = this.currentUserSubject.asObservable();
  
  private isAuthenticatedSubject = new BehaviorSubject<boolean>(false);
  public isAuthenticated$ = this.isAuthenticatedSubject.asObservable();

  // Demo users for testing
  private demoUsers: User[] = [
    {
      id: '1',
      name: 'Sarah Chen',
      email: 'sarah.chen@email.com',
      grade: '11th Grade',
      targetScore: 1500,
      profileImage: 'https://images.unsplash.com/photo-1494790108755-2616b612b77c?w=150&h=150&fit=crop&crop=face'
    },
    {
      id: '2', 
      name: 'Alex Johnson',
      email: 'alex.johnson@email.com',
      grade: '12th Grade',
      targetScore: 1450
    }
  ];

  constructor() {
    // Check if user is already logged in (from localStorage)
    const savedUser = localStorage.getItem('aceprep_user');
    if (savedUser) {
      const user = JSON.parse(savedUser);
      this.currentUserSubject.next(user);
      this.isAuthenticatedSubject.next(true);
    }
  }

  login(email: string, password: string): Observable<boolean> {
    return new Observable(observer => {
      // Demo login - accept any email/password combination
      setTimeout(() => {
        let user = this.demoUsers.find(u => u.email === email);
        
        // If no specific demo user found, create a generic one
        if (!user) {
          user = {
            id: Date.now().toString(),
            name: 'Demo User',
            email: email,
            grade: '11th Grade',
            targetScore: 1450
          };
        }

        // Save to localStorage
        localStorage.setItem('aceprep_user', JSON.stringify(user));
        
        // Update subjects
        this.currentUserSubject.next(user);
        this.isAuthenticatedSubject.next(true);
        
        observer.next(true);
        observer.complete();
      }, 1000); // Simulate API delay
    });
  }

  logout(): void {
    localStorage.removeItem('aceprep_user');
    this.currentUserSubject.next(null);
    this.isAuthenticatedSubject.next(false);
  }

  getCurrentUser(): User | null {
    return this.currentUserSubject.value;
  }

  isAuthenticated(): boolean {
    return this.isAuthenticatedSubject.value;
  }

  // Quick demo login method
  quickLogin(): void {
    this.login('demo@aceprep.com', 'demo123').subscribe();
  }
}