import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatDividerModule } from '@angular/material/divider';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-login',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatSnackBarModule,
    MatDividerModule,
  ],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class LoginComponent {
  loginForm: FormGroup;
  hidePassword = true;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router,
    private snackBar: MatSnackBar
  ) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(4)]],
    });
  }

  quickFillAdmin(): void {
    this.loginForm.setValue({
      email: 'jane.smith@company.com',
      password: 'admin123',
    });
  }

  quickFillEmployee(): void {
    this.loginForm.setValue({
      email: 'john.doe@company.com',
      password: 'emp123',
    });
  }

  onLogin(): void {
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    const { email, password } = this.loginForm.value;

    // Simulated credential check
    if (email === 'jane.smith@company.com' && password === 'admin123') {
      this.authService.login('hr', { id: 2, name: 'Jane Smith', email });
      this.snackBar.open('Welcome back, Jane! (HR Admin)', 'Close', { duration: 3000 });
      this.router.navigate(['/dashboard']);
    } else if (email === 'john.doe@company.com' && password === 'emp123') {
      this.authService.login('employee', { id: 1, name: 'John Doe', email });
      this.snackBar.open('Welcome back, John! (Employee)', 'Close', { duration: 3000 });
      this.router.navigate(['/dashboard']);
    } else {
      this.snackBar.open('Invalid credentials. Use the quick-fill buttons!', 'Close', { duration: 4000 });
    }
  }
}
