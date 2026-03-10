import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { Employee } from '../../models/employee.interface';
import { EmployeeService } from '../../services/employee';
import { AttendanceService } from '../../services/attendance';
import { HighlightAbsentDirective } from '../../directives/highlight-absent.directive';

// Attendance tracker — uses a reactive form for marking attendance
@Component({
  selector: 'app-attendance-tracker',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatFormFieldModule,
    MatSelectModule,
    MatSnackBarModule,
    HighlightAbsentDirective,
  ],
  templateUrl: './attendance-tracker.html',
  styleUrl: './attendance-tracker.css',
})
export class AttendanceTracker implements OnInit {
  employees: Employee[] = [];
  attendanceMarked: { [key: number]: string } = {};
  attendanceForm!: FormGroup;

  constructor(
    private fb: FormBuilder,
    private employeeService: EmployeeService,
    private attendanceService: AttendanceService,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    // Reactive form for quick attendance marking
    this.attendanceForm = this.fb.group({
      employeeId: [null, Validators.required],
      status: ['Present', Validators.required],
    });

    this.employeeService.getEmployees().subscribe({
      next: (employees) => (this.employees = employees),
    });
  }

  // Mark attendance via form submission (POST)
  onSubmit(): void {
    if (this.attendanceForm.invalid) return;

    const { employeeId, status } = this.attendanceForm.value;
    this.attendanceService.markAttendance(employeeId, status).subscribe({
      next: () => {
        this.attendanceMarked[employeeId] = status;
        this.snackBar.open(`Attendance marked as ${status}!`, 'Close', { duration: 3000 });
        this.attendanceForm.reset({ status: 'Present' });
      },
    });
  }

  // Quick-mark buttons for individual employees
  markAttendance(employeeId: number, status: 'Present' | 'Absent'): void {
    this.attendanceService.markAttendance(employeeId, status).subscribe({
      next: () => {
        this.attendanceMarked[employeeId] = status;
        this.snackBar.open(`Attendance marked as ${status}!`, 'Close', { duration: 3000 });
      },
    });
  }
}
