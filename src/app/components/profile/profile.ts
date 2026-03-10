import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatSelectModule } from '@angular/material/select';
import { AuthService } from '../../services/auth';

// Profile component — template-driven form for updating user profile
@Component({
  selector: 'app-profile',
  imports: [
    CommonModule,
    FormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatSnackBarModule,
    MatSelectModule,
  ],
  templateUrl: './profile.html',
  styleUrl: './profile.css',
})
export class ProfileComponent implements OnInit {
  // Profile form model (template-driven)
  profile = {
    name: '',
    email: '',
    role: '',
  };

  currentRole = '';

  constructor(
    private authService: AuthService,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    const user = this.authService.getCurrentUser();
    this.profile.name = user.name;
    this.profile.email = user.email;
    this.currentRole = this.authService.getRole();
  }

  // Save profile changes
  onSave(): void {
    this.authService.updateProfile({
      name: this.profile.name,
      email: this.profile.email,
    });
    this.snackBar.open('Profile updated successfully!', 'Close', {
      duration: 3000,
    });
  }

  switchRole(role: 'employee' | 'hr'): void {
    const user = this.authService.getCurrentUser();
    this.authService.login(role, user);
    this.currentRole = role;
    this.snackBar.open(`Switched to ${role.toUpperCase()} role`, 'Close', {
      duration: 3000,
    });
  }
}
