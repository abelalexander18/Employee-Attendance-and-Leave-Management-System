import { Injectable } from '@angular/core';
import { LeaveRequest } from '../models/leave-request.interface';

@Injectable({
  providedIn: 'root',
})
export class LeaveService {
  
  private leaveRequests: LeaveRequest[] = [
    {
      id: 1,
      employeeId: 1,
      startDate: new Date('2026-01-25'),
      endDate: new Date('2026-01-27'),
      reason: 'Family vacation',
      status: 'Pending'
    },
    {
      id: 2,
      employeeId: 3,
      startDate: new Date('2026-02-01'),
      endDate: new Date('2026-02-03'),
      reason: 'Medical appointment',
      status: 'Pending'
    }
  ];

  private nextId = 3;

  constructor() { }

  getLeaveRequests(): LeaveRequest[] {
    return this.leaveRequests;
  }

  getPendingLeaveRequests(): LeaveRequest[] {
    return this.leaveRequests.filter(req => req.status === 'Pending');
  }

  addLeaveRequest(request: Omit<LeaveRequest, 'id' | 'status'>): void {
    const newRequest: LeaveRequest = {
      id: this.nextId++,
      ...request,
      status: 'Pending'
    };
    this.leaveRequests.push(newRequest);
  }

  approveLeaveRequest(id: number): void {
    const request = this.leaveRequests.find(req => req.id === id);
    if (request) {
      request.status = 'Approved';
    }
  }

  rejectLeaveRequest(id: number): void {
    const request = this.leaveRequests.find(req => req.id === id);
    if (request) {
      request.status = 'Rejected';
    }
  }

  getPendingCount(): number {
    return this.leaveRequests.filter(req => req.status === 'Pending').length;
  }
}
