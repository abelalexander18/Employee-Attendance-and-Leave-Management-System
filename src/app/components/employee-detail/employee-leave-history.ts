import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { MatTableModule } from '@angular/material/table';
import { LeaveRequest } from '../../models/leave-request.interface';
import { LeaveService } from '../../services/leave';
import { HighlightPendingDirective } from '../../directives/highlight-pending.directive';
import { LeaveStatusFilterPipe } from '../../pipes/leave-status-filter.pipe';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { FormsModule } from '@angular/forms';

// Child route component — shows leave history for a specific employee
@Component({
  selector: 'app-employee-leave-history',
  imports: [
    CommonModule,
    FormsModule,
    MatTableModule,
    MatFormFieldModule,
    MatSelectModule,
    HighlightPendingDirective,
    LeaveStatusFilterPipe,
  ],
  template: `
    <div class="leave-history">
      <h3>Leave History</h3>

      <!-- Filter by leave status -->
      <mat-form-field appearance="outline" class="filter-field">
        <mat-label>Filter by Status</mat-label>
        <mat-select [(ngModel)]="statusFilter">
          <mat-option value="All">All</mat-option>
          <mat-option value="Pending">Pending</mat-option>
          <mat-option value="Approved">Approved</mat-option>
          <mat-option value="Rejected">Rejected</mat-option>
        </mat-select>
      </mat-form-field>

      <table mat-table [dataSource]="leaves | leaveStatusFilter:statusFilter" class="mat-elevation-z2 full-width">
        <ng-container matColumnDef="startDate">
          <th mat-header-cell *matHeaderCellDef>Start Date</th>
          <td mat-cell *matCellDef="let leave">{{ leave.startDate | date:'mediumDate' }}</td>
        </ng-container>
        <ng-container matColumnDef="endDate">
          <th mat-header-cell *matHeaderCellDef>End Date</th>
          <td mat-cell *matCellDef="let leave">{{ leave.endDate | date:'mediumDate' }}</td>
        </ng-container>
        <ng-container matColumnDef="reason">
          <th mat-header-cell *matHeaderCellDef>Reason</th>
          <td mat-cell *matCellDef="let leave">{{ leave.reason }}</td>
        </ng-container>
        <ng-container matColumnDef="status">
          <th mat-header-cell *matHeaderCellDef>Status</th>
          <td mat-cell *matCellDef="let leave">
            <span [appHighlightPending]="leave.status" style="padding:4px 12px;border-radius:4px;">
              {{ leave.status }}
            </span>
          </td>
        </ng-container>
        <tr mat-header-row *matHeaderRowDef="displayedColumns"></tr>
        <tr mat-row *matRowDef="let row; columns: displayedColumns"></tr>
      </table>

      <p *ngIf="leaves.length === 0" class="no-data">No leave records found.</p>
    </div>
  `,
  styles: [`
    .leave-history { padding: 16px 0; }
    .full-width { width: 100%; }
    .filter-field { margin-bottom: 16px; }
    .no-data { text-align: center; color: #666; padding: 24px; }
  `],
})
export class EmployeeLeaveHistoryComponent implements OnInit {
  leaves: LeaveRequest[] = [];
  statusFilter = 'All';
  displayedColumns = ['startDate', 'endDate', 'reason', 'status'];

  constructor(
    private route: ActivatedRoute,
    private leaveService: LeaveService
  ) {}

  ngOnInit(): void {
    const employeeId = Number(this.route.parent?.snapshot.paramMap.get('id'));
    this.leaveService.getLeaveHistory(employeeId).subscribe({
      next: (leaves) => (this.leaves = leaves),
    });
  }
}
