import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LeaveRequest } from '../../models/leave-request.interface';
import { Employee } from '../../models/employee.interface';
import { LeaveService } from '../../services/leave';
import { EmployeeService } from '../../services/employee';

@Component({
  selector: 'app-leave-approval',
  imports: [CommonModule],
  templateUrl: './leave-approval.html',
  styleUrl: './leave-approval.css',
})
export class LeaveApprovalComponent implements OnInit {
  
  leaveRequests: LeaveRequest[] = [];

  constructor(
    private leaveService: LeaveService,
    private employeeService: EmployeeService
  ) { }

  ngOnInit(): void {
    this.loadLeaveRequests();
  }

  loadLeaveRequests(): void {
    this.leaveRequests = this.leaveService.getLeaveRequests();
  }

  getEmployeeName(employeeId: number): string {
    const employee = this.employeeService.getEmployeeById(employeeId);
    return employee ? employee.name : 'Unknown';
  }

  approveRequest(id: number): void {
    this.leaveService.approveLeaveRequest(id);
    alert('Leave request approved!');
    this.loadLeaveRequests();
  }

  rejectRequest(id: number): void {
    this.leaveService.rejectLeaveRequest(id);
    alert('Leave request rejected!');
    this.loadLeaveRequests();
  }
}
