import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { EmployeeService } from '../../services/employee';
import { AttendanceService } from '../../services/attendance';
import { LeaveService } from '../../services/leave';

@Component({
  selector: 'app-dashboard',
  imports: [CommonModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class DashboardComponent implements OnInit {
  
  totalEmployees: number = 0;
  presentToday: number = 0;
  pendingLeaveRequests: number = 0;

  constructor(
    private employeeService: EmployeeService,
    private attendanceService: AttendanceService,
    private leaveService: LeaveService
  ) { }

  ngOnInit(): void {
    this.loadDashboardData();
  }

  loadDashboardData(): void {
    this.totalEmployees = this.employeeService.getTotalEmployees();
    this.presentToday = this.attendanceService.getTodayPresentCount();
    this.pendingLeaveRequests = this.leaveService.getPendingCount();
  }
}
