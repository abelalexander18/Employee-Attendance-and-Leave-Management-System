import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { LeaveRequest } from '../models/leave-request.interface';

// Service for managing leave requests via REST API
@Injectable({
  providedIn: 'root',
})
export class LeaveService {
  private apiUrl = 'http://localhost:3000/leaves';

  constructor(private http: HttpClient) {}

  // GET all leave requests
  getLeaveRequests(): Observable<LeaveRequest[]> {
    return this.http.get<LeaveRequest[]>(this.apiUrl);
  }

  // GET only pending leave requests
  getPendingLeaveRequests(): Observable<LeaveRequest[]> {
    return this.http.get<LeaveRequest[]>(`${this.apiUrl}?status=Pending`);
  }

  // GET leave history for a specific employee
  getLeaveHistory(employeeId: number): Observable<LeaveRequest[]> {
    return this.http.get<LeaveRequest[]>(`${this.apiUrl}?employeeId=${employeeId}`);
  }

  // POST — apply for leave
  applyLeave(request: Omit<LeaveRequest, 'id' | 'status'>): Observable<LeaveRequest> {
    const newRequest = { ...request, status: 'Pending' as const };
    return this.http.post<LeaveRequest>(this.apiUrl, newRequest);
  }

  // PATCH — approve a leave request
  approveLeave(id: number): Observable<LeaveRequest> {
    return this.http.patch<LeaveRequest>(`${this.apiUrl}/${id}`, { status: 'Approved' });
  }

  // PATCH — reject a leave request
  rejectLeave(id: number): Observable<LeaveRequest> {
    return this.http.patch<LeaveRequest>(`${this.apiUrl}/${id}`, { status: 'Rejected' });
  }

  // GET count of pending requests
  getPendingCount(): Observable<number> {
    return this.getPendingLeaveRequests().pipe(map((requests) => requests.length));
  }
}
