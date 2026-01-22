import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Employee } from '../../models/employee.interface';
import { EmployeeService } from '../../services/employee';
import { AttendanceService } from '../../services/attendance';

@Component({
  selector: 'app-attendance-tracker',
  imports: [CommonModule],
  templateUrl: './attendance-tracker.html',
  styleUrl: './attendance-tracker.css',
})
export class AttendanceTracker implements OnInit {
  
  employees: Employee[] = [];
  attendanceMarked: { [key: number]: string } = {};

  constructor(
    private employeeService: EmployeeService,
    private attendanceService: AttendanceService
  ) { }

  ngOnInit(): void {
    this.employees = this.employeeService.getEmployees();
  }

  markPresent(employeeId: number): void {
    this.attendanceService.markAttendance(employeeId, 'Present');
    this.attendanceMarked[employeeId] = 'Present';
    alert('Attendance marked as Present!');
  }

  markAbsent(employeeId: number): void {
    this.attendanceService.markAttendance(employeeId, 'Absent');
    this.attendanceMarked[employeeId] = 'Absent';
    alert('Attendance marked as Absent!');
  }
}

