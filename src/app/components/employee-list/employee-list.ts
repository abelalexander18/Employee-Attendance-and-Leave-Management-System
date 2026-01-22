import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Employee } from '../../models/employee.interface';
import { AttendanceRecord } from '../../models/attendance-record.interface';
import { EmployeeService } from '../../services/employee';
import { AttendanceService } from '../../services/attendance';

@Component({
  selector: 'app-employee-list',
  imports: [CommonModule, FormsModule],
  templateUrl: './employee-list.html',
  styleUrl: './employee-list.css',
})
export class EmployeeList implements OnInit {
  
  employees: Employee[] = [];
  showAddForm: boolean = false;
  selectedEmployeeId: number | null = null;
  attendanceRecords: AttendanceRecord[] = [];

  newEmployee = {
    id: null as number | null,
    name: '',
    department: '',
    role: ''
  };

  constructor(
    private employeeService: EmployeeService,
    private attendanceService: AttendanceService
  ) { }

  ngOnInit(): void {
    this.loadEmployees();
  }

  loadEmployees(): void {
    this.employees = this.employeeService.getEmployees().sort((a, b) => a.id - b.id);
  }

  toggleAddForm(): void {
    this.showAddForm = !this.showAddForm;
    if (this.showAddForm) {
      this.resetForm();
    }
  }

  addEmployee(): void {
    if (!this.newEmployee.name || !this.newEmployee.department || !this.newEmployee.role) {
      alert('Please fill in all fields!');
      return;
    }

    if (this.newEmployee.id !== null) {
      const existingEmployee = this.employeeService.getEmployeeById(this.newEmployee.id);
      if (existingEmployee) {
        alert(`Employee ID ${this.newEmployee.id} already exists! Please use a different ID.`);
        return;
      }
    }

    this.employeeService.addEmployee(this.newEmployee);
    this.loadEmployees();
    this.showAddForm = false;
    this.resetForm();
    alert('Employee added successfully!');
  }

  removeEmployee(id: number, name: string): void {
    if (confirm(`Are you sure you want to remove ${name}?`)) {
      this.employeeService.removeEmployee(id);
      this.loadEmployees();
      alert('Employee removed successfully!');
    }
  }

  viewAttendance(employeeId: number): void {
    if (this.selectedEmployeeId === employeeId) {
      this.selectedEmployeeId = null;
      this.attendanceRecords = [];
    } else {
      this.selectedEmployeeId = employeeId;
      this.attendanceRecords = this.attendanceService.getAttendanceByEmployee(employeeId);
    }
  }

  resetForm(): void {
    this.newEmployee = {
      id: null,
      name: '',
      department: '',
      role: ''
    };
  }

  getEmployeeName(employeeId: number): string {
    const employee = this.employeeService.getEmployeeById(employeeId);
    return employee ? employee.name : 'Unknown';
  }
}
