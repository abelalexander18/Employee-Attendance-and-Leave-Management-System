import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Employee } from '../../models/employee.interface';
import { EmployeeService } from '../../services/employee';
import { LeaveService } from '../../services/leave';

@Component({
  selector: 'app-leave-request',
  imports: [CommonModule, FormsModule],
  templateUrl: './leave-request.html',
  styleUrl: './leave-request.css',
})
export class LeaveRequestComponent implements OnInit {
  
  employees: Employee[] = [];

  leaveForm = {
    employeeId: 0,
    startDate: '',
    endDate: '',
    reason: ''
  };

  constructor(
    private employeeService: EmployeeService,
    private leaveService: LeaveService
  ) { }

  ngOnInit(): void {
    this.employees = this.employeeService.getEmployees();
  }

  onSubmit(): void {
    if (!this.leaveForm.employeeId || !this.leaveForm.startDate || 
        !this.leaveForm.endDate || !this.leaveForm.reason) {
      alert('Please fill in all fields!');
      return;
    }

    const startDate = new Date(this.leaveForm.startDate);
    const endDate = new Date(this.leaveForm.endDate);

    if (endDate < startDate) {
      alert('To Date cannot be earlier than From Date! Please select valid dates.');
      return;
    }

    const request = {
      employeeId: Number(this.leaveForm.employeeId),
      startDate: startDate,
      endDate: endDate,
      reason: this.leaveForm.reason
    };

    this.leaveService.addLeaveRequest(request);
    
    alert('Leave request submitted successfully!');

    this.leaveForm = {
      employeeId: 0,
      startDate: '',
      endDate: '',
      reason: ''
    };
  }
}
