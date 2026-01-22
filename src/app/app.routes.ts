import { Routes } from '@angular/router';
import { DashboardComponent } from './components/dashboard/dashboard';
import { EmployeeList } from './components/employee-list/employee-list';
import { AttendanceTracker } from './components/attendance-tracker/attendance-tracker';
import { LeaveRequestComponent } from './components/leave-request/leave-request';
import { LeaveApprovalComponent } from './components/leave-approval/leave-approval';

export const routes: Routes = [
  { path: '', redirectTo: '/dashboard', pathMatch: 'full' },
  { path: 'dashboard', component: DashboardComponent },
  { path: 'employees', component: EmployeeList },
  { path: 'attendance', component: AttendanceTracker },
  { path: 'leave-request', component: LeaveRequestComponent },
  { path: 'leave-approval', component: LeaveApprovalComponent },
];

