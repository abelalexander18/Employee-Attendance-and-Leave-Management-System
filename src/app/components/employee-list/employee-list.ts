import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatCardModule } from '@angular/material/card';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { Employee } from '../../models/employee.interface';
import { EmployeeService } from '../../services/employee';
import { DepartmentFilterPipe } from '../../pipes/department-filter.pipe';

@Component({
  selector: 'app-employee-list',
  imports: [
    CommonModule,
    FormsModule,
    RouterLink,
    MatTableModule,
    MatButtonModule,
    MatIconModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatCardModule,
    MatSnackBarModule,
    DepartmentFilterPipe,
  ],
  templateUrl: './employee-list.html',
  styleUrl: './employee-list.css',
})
export class EmployeeList implements OnInit {
  employees: Employee[] = [];
  showAddForm = false;
  displayedColumns = ['id', 'name', 'email', 'department', 'role', 'actions'];
  departmentFilter = 'All';
  departments = ['All', 'IT', 'HR', 'Sales', 'Finance'];

  // Template-driven form model for adding new employees
  newEmployee = {
    name: '',
    email: '',
    department: '',
    role: '',
  };

  constructor(
    private employeeService: EmployeeService,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.loadEmployees();
  }

  loadEmployees(): void {
    this.employeeService.getEmployees().subscribe({
      next: (employees) =>
        (this.employees = employees.sort((a, b) => a.id - b.id)),
    });
  }

  toggleAddForm(): void {
    this.showAddForm = !this.showAddForm;
    if (this.showAddForm) {
      this.resetForm();
    }
  }

  // Add employee via POST request
  addEmployee(): void {
    if (
      !this.newEmployee.name ||
      !this.newEmployee.email ||
      !this.newEmployee.department ||
      !this.newEmployee.role
    ) {
      this.snackBar.open('Please fill in all fields!', 'Close', { duration: 3000 });
      return;
    }

    this.employeeService.addEmployee(this.newEmployee).subscribe({
      next: () => {
        this.loadEmployees();
        this.showAddForm = false;
        this.resetForm();
        this.snackBar.open('Employee added successfully!', 'Close', { duration: 3000 });
      },
    });
  }

  // Delete employee via DELETE request
  removeEmployee(id: number, name: string): void {
    if (confirm(`Are you sure you want to remove ${name}?`)) {
      this.employeeService.deleteEmployee(id).subscribe({
        next: () => {
          this.loadEmployees();
          this.snackBar.open('Employee removed successfully!', 'Close', { duration: 3000 });
        },
      });
    }
  }

  resetForm(): void {
    this.newEmployee = { name: '', email: '', department: '', role: '' };
  }
}
