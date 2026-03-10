import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { EmployeeService } from '../../services/employee';
import { AttendanceService } from '../../services/attendance';
import { LeaveService } from '../../services/leave';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-dashboard',
  imports: [CommonModule, RouterLink, MatCardModule, MatIconModule, MatButtonModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class DashboardComponent implements OnInit {
  totalEmployees: number = 0;
  presentToday: number = 0;
  pendingLeaveRequests: number = 0;
  userName = '';
  isHR = false;
  today = new Date();

  constructor(
    private employeeService: EmployeeService,
    private attendanceService: AttendanceService,
    private leaveService: LeaveService,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    this.userName = this.authService.getCurrentUser().name;
    this.isHR = this.authService.isHR();
    this.loadDashboardData();
  }

  loadDashboardData(): void {
    this.employeeService.getEmployees().subscribe({
      next: (employees) => (this.totalEmployees = employees.length),
    });
    this.attendanceService.getTodayPresentCount().subscribe({
      next: (count) => (this.presentToday = count),
    });
    this.leaveService.getPendingCount().subscribe({
      next: (count) => (this.pendingLeaveRequests = count),
    });
  }
}
