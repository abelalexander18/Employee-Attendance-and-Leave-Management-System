import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { Employee } from '../../models/employee.interface';
import { EmployeeService } from '../../services/employee';
import { LeaveService } from '../../services/leave';

// Leave request — reactive form with validation for date fields and required fields
@Component({
  selector: 'app-leave-request',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatIconModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatSnackBarModule,
  ],
  templateUrl: './leave-request.html',
  styleUrl: './leave-request.css',
})
export class LeaveRequestComponent implements OnInit {
  employees: Employee[] = [];
  leaveForm!: FormGroup;

  constructor(
    private fb: FormBuilder,
    private employeeService: EmployeeService,
    private leaveService: LeaveService,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    // Reactive form with validators
    this.leaveForm = this.fb.group({
      employeeId: [null, Validators.required],
      startDate: [null, Validators.required],
      endDate: [null, Validators.required],
      reason: ['', [Validators.required, Validators.minLength(5)]],
    });

    this.employeeService.getEmployees().subscribe({
      next: (employees) => (this.employees = employees),
    });
  }

  onSubmit(): void {
    if (this.leaveForm.invalid) {
      this.leaveForm.markAllAsTouched();
      return;
    }

    const formValue = this.leaveForm.value;
    const startDate = new Date(formValue.startDate);
    const endDate = new Date(formValue.endDate);

    // Date validation: end date must not be before start date
    if (endDate < startDate) {
      this.snackBar.open('End date cannot be before start date!', 'Close', { duration: 3000 });
      return;
    }

    const request = {
      employeeId: Number(formValue.employeeId),
      startDate: startDate.toISOString().split('T')[0],
      endDate: endDate.toISOString().split('T')[0],
      reason: formValue.reason,
    };

    this.leaveService.applyLeave(request).subscribe({
      next: () => {
        this.snackBar.open('Leave request submitted successfully!', 'Close', { duration: 3000 });
        this.leaveForm.reset();
      },
    });
  }
}
