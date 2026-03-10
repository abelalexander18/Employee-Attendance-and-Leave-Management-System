import { Component, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { LeaveRequest } from '../../models/leave-request.interface';

// Dialog for confirming leave approval or rejection
@Component({
  selector: 'app-leave-approval-dialog',
  imports: [CommonModule, MatDialogModule, MatButtonModule, MatIconModule],
  template: `
    <h2 mat-dialog-title>Leave Request Review</h2>
    <mat-dialog-content>
      <p><strong>Employee:</strong> {{ data.employeeName }}</p>
      <p><strong>From:</strong> {{ data.request.startDate | date:'mediumDate' }}</p>
      <p><strong>To:</strong> {{ data.request.endDate | date:'mediumDate' }}</p>
      <p><strong>Reason:</strong> {{ data.request.reason }}</p>
      <p><strong>Current Status:</strong> {{ data.request.status }}</p>
    </mat-dialog-content>
    <mat-dialog-actions align="end">
      <button mat-button mat-dialog-close>Cancel</button>
      <button mat-raised-button color="primary" (click)="dialogRef.close('approve')">
        <mat-icon>check</mat-icon> Approve
      </button>
      <button mat-raised-button color="warn" (click)="dialogRef.close('reject')">
        <mat-icon>close</mat-icon> Reject
      </button>
    </mat-dialog-actions>
  `,
})
export class LeaveApprovalDialogComponent {
  constructor(
    public dialogRef: MatDialogRef<LeaveApprovalDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: { request: LeaveRequest; employeeName: string }
  ) {}
}
