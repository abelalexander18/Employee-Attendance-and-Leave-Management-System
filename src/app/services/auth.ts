import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

export interface AppUser {
  id: number;
  name: string;
  email: string;
}

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private roleSubject = new BehaviorSubject<string>('');
  role$: Observable<string> = this.roleSubject.asObservable();

  private loggedInSubject = new BehaviorSubject<boolean>(false);
  isLoggedIn$: Observable<boolean> = this.loggedInSubject.asObservable();

  private currentUser: AppUser | null = null;

  constructor() {}

  login(role: 'employee' | 'hr', user?: AppUser): void {
    this.roleSubject.next(role);
    this.loggedInSubject.next(true);
    if (user) {
      this.currentUser = user;
    }
  }

  logout(): void {
    this.loggedInSubject.next(false);
    this.roleSubject.next('');
    this.currentUser = null;
  }

  getRole(): string {
    return this.roleSubject.value;
  }

  isLoggedIn(): boolean {
    return this.loggedInSubject.value;
  }

  isHR(): boolean {
    return this.roleSubject.value === 'hr';
  }

  getCurrentUser(): AppUser {
    return this.currentUser || { id: 0, name: 'Guest', email: '' };
  }

  updateProfile(data: { name: string; email: string }): void {
    if (this.currentUser) {
      this.currentUser = { ...this.currentUser, ...data };
    }
  }
}
