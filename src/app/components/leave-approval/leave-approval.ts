import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { LeaveRequest } from '../../models/leave-request.interface';
import { LeaveService } from '../../services/leave';
import { EmployeeService } from '../../services/employee';
import { HighlightPendingDirective } from '../../directives/highlight-pending.directive';
import { LeaveStatusFilterPipe } from '../../pipes/leave-status-filter.pipe';
import { LeaveApprovalDialogComponent } from './leave-approval-dialog';

// Leave approval — HR-only view for managing leave requests
@Component({
  selector: 'app-leave-approval',
  imports: [
    CommonModule,
    FormsModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatDialogModule,
    MatSnackBarModule,
    MatFormFieldModule,
    MatSelectModule,
    HighlightPendingDirective,
    LeaveStatusFilterPipe,
  ],
  templateUrl: './leave-approval.html',
  styleUrl: './leave-approval.css',
})
export class LeaveApprovalComponent implements OnInit {
  leaveRequests: LeaveRequest[] = [];
  employeeNames: { [key: number]: string } = {};
  statusFilter = 'All';

  private dialog = inject(MatDialog);

  constructor(
    private leaveService: LeaveService,
    private employeeService: EmployeeService,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.loadLeaveRequests();
  }

  loadLeaveRequests(): void {
    this.leaveService.getLeaveRequests().subscribe({
      next: (requests) => {
        this.leaveRequests = requests;
        // Pre-fetch employee names for display
        requests.forEach((req) => {
          if (!this.employeeNames[req.employeeId]) {
            this.employeeService.getEmployeeById(req.employeeId).subscribe({
              next: (emp) => (this.employeeNames[req.employeeId] = emp.name),
              error: () => (this.employeeNames[req.employeeId] = 'Unknown'),
            });
          }
        });
      },
    });
  }

  getEmployeeName(employeeId: number): string {
    return this.employeeNames[employeeId] || 'Loading...';
  }

  // Open Material Dialog for approval confirmation
  openApprovalDialog(request: LeaveRequest): void {
    const dialogRef = this.dialog.open(LeaveApprovalDialogComponent, {
      width: '400px',
      data: {
        request,
        employeeName: this.getEmployeeName(request.employeeId),
      },
    });

    dialogRef.afterClosed().subscribe((result: string) => {
      if (result === 'approve') {
        this.leaveService.approveLeave(request.id).subscribe({
          next: () => {
            this.snackBar.open('Leave request approved!', 'Close', { duration: 3000 });
            this.loadLeaveRequests();
          },
        });
      } else if (result === 'reject') {
        this.leaveService.rejectLeave(request.id).subscribe({
          next: () => {
            this.snackBar.open('Leave request rejected!', 'Close', { duration: 3000 });
            this.loadLeaveRequests();
          },
        });
      }
    });
  }
}
