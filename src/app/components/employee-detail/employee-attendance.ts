import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { MatTableModule } from '@angular/material/table';
import { MatChipsModule } from '@angular/material/chips';
import { AttendanceRecord } from '../../models/attendance.interface';
import { AttendanceService } from '../../services/attendance';
import { HighlightAbsentDirective } from '../../directives/highlight-absent.directive';
import { AttendanceFilterPipe } from '../../pipes/attendance-filter.pipe';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { FormsModule } from '@angular/forms';

// Child route component — shows attendance history for a specific employee
@Component({
  selector: 'app-employee-attendance',
  imports: [
    CommonModule,
    FormsModule,
    MatTableModule,
    MatChipsModule,
    MatFormFieldModule,
    MatSelectModule,
    HighlightAbsentDirective,
    AttendanceFilterPipe,
  ],
  template: `
    <div class="attendance-history">
      <h3>Attendance Records</h3>

      <!-- Filter by status -->
      <mat-form-field appearance="outline" class="filter-field">
        <mat-label>Filter by Status</mat-label>
        <mat-select [(ngModel)]="statusFilter">
          <mat-option value="All">All</mat-option>
          <mat-option value="Present">Present</mat-option>
          <mat-option value="Absent">Absent</mat-option>
        </mat-select>
      </mat-form-field>

      <table mat-table [dataSource]="records | attendanceFilter:statusFilter" class="mat-elevation-z2 full-width">
        <ng-container matColumnDef="date">
          <th mat-header-cell *matHeaderCellDef>Date</th>
          <td mat-cell *matCellDef="let record">{{ record.date | date:'mediumDate' }}</td>
        </ng-container>
        <ng-container matColumnDef="status">
          <th mat-header-cell *matHeaderCellDef>Status</th>
          <td mat-cell *matCellDef="let record">
            <span [appHighlightAbsent]="record.status" style="padding:4px 12px;border-radius:4px;">
              {{ record.status }}
            </span>
          </td>
        </ng-container>
        <tr mat-header-row *matHeaderRowDef="['date', 'status']"></tr>
        <tr mat-row *matRowDef="let row; columns: ['date', 'status']"></tr>
      </table>

      <p *ngIf="records.length === 0" class="no-data">No attendance records found.</p>
    </div>
  `,
  styles: [`
    .attendance-history { padding: 16px 0; }
    .full-width { width: 100%; }
    .filter-field { margin-bottom: 16px; }
    .no-data { text-align: center; color: #666; padding: 24px; }
  `],
})
export class EmployeeAttendanceComponent implements OnInit {
  records: AttendanceRecord[] = [];
  statusFilter = 'All';

  constructor(
    private route: ActivatedRoute,
    private attendanceService: AttendanceService
  ) {}

  ngOnInit(): void {
    // Get employeeId from parent route params
    const employeeId = Number(this.route.parent?.snapshot.paramMap.get('id'));
    this.attendanceService.getAttendanceByEmployee(employeeId).subscribe({
      next: (records) => (this.records = records),
    });
  }
}
