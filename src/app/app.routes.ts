import { Routes } from '@angular/router';
import { LoginComponent } from './components/login/login';
import { DashboardComponent } from './components/dashboard/dashboard';
import { EmployeeList } from './components/employee-list/employee-list';
import { EmployeeDetailComponent } from './components/employee-detail/employee-detail';
import { EmployeeAttendanceComponent } from './components/employee-detail/employee-attendance';
import { EmployeeLeaveHistoryComponent } from './components/employee-detail/employee-leave-history';
import { AttendanceTracker } from './components/attendance-tracker/attendance-tracker';
import { LeaveRequestComponent } from './components/leave-request/leave-request';
import { LeaveApprovalComponent } from './components/leave-approval/leave-approval';
import { ProfileComponent } from './components/profile/profile';
import { authGuard } from './guards/auth.guard';
import { hrGuard } from './guards/hr.guard';

export const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: '', redirectTo: '/dashboard', pathMatch: 'full' },
  { path: 'dashboard', component: DashboardComponent, canActivate: [authGuard] },
  { path: 'employees', component: EmployeeList, canActivate: [authGuard] },
  {
    path: 'employees/:id',
    component: EmployeeDetailComponent,
    canActivate: [authGuard],
    children: [
      { path: '', redirectTo: 'attendance', pathMatch: 'full' },
      { path: 'attendance', component: EmployeeAttendanceComponent },
      { path: 'leave-history', component: EmployeeLeaveHistoryComponent },
    ],
  },
  { path: 'attendance', component: AttendanceTracker, canActivate: [authGuard] },
  { path: 'leave-request', component: LeaveRequestComponent, canActivate: [authGuard] },
  { path: 'leave-approval', component: LeaveApprovalComponent, canActivate: [hrGuard] },
  { path: 'profile', component: ProfileComponent, canActivate: [authGuard] },
  { path: '**', redirectTo: '/login' },
];

