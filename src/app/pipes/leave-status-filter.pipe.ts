import { Pipe, PipeTransform } from '@angular/core';
import { LeaveRequest } from '../models/leave-request.interface';

// Filters leave requests by status (Pending, Approved, Rejected)
// Usage: leaveRequests | leaveStatusFilter:'Pending'
@Pipe({
  name: 'leaveStatusFilter',
  pure: false,
})
export class LeaveStatusFilterPipe implements PipeTransform {
  transform(requests: LeaveRequest[], status: string): LeaveRequest[] {
    if (!status || status === 'All') {
      return requests;
    }
    return requests.filter(
      (req) => req.status.toLowerCase() === status.toLowerCase()
    );
  }
}
