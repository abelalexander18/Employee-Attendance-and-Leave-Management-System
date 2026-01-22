import { Injectable } from '@angular/core';
import { AttendanceRecord } from '../models/attendance-record.interface';

@Injectable({
  providedIn: 'root',
})
export class AttendanceService {
  
  private attendanceRecords: AttendanceRecord[] = [
    { employeeId: 1, date: new Date('2026-01-20'), status: 'Present' },
    { employeeId: 2, date: new Date('2026-01-20'), status: 'Present' },
    { employeeId: 3, date: new Date('2026-01-20'), status: 'Absent' },
    { employeeId: 4, date: new Date('2026-01-20'), status: 'Present' },
    { employeeId: 5, date: new Date('2026-01-20'), status: 'Present' },
  ];

  constructor() { }

  getAttendanceRecords(): AttendanceRecord[] {
    return this.attendanceRecords;
  }

  getAttendanceByEmployee(employeeId: number): AttendanceRecord[] {
    return this.attendanceRecords.filter(record => record.employeeId === employeeId);
  }

  markAttendance(employeeId: number, status: 'Present' | 'Absent'): void {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const existingRecord = this.attendanceRecords.find(
      record => record.employeeId === employeeId && 
      this.isSameDate(record.date, today)
    );

    if (existingRecord) {
      existingRecord.status = status;
    } else {
      this.attendanceRecords.push({
        employeeId: employeeId,
        date: today,
        status: status
      });
    }
  }

  getTodayPresentCount(): number {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    return this.attendanceRecords.filter(
      record => this.isSameDate(record.date, today) && record.status === 'Present'
    ).length;
  }

  private isSameDate(date1: Date, date2: Date): boolean {
    return date1.getDate() === date2.getDate() &&
           date1.getMonth() === date2.getMonth() &&
           date1.getFullYear() === date2.getFullYear();
  }
}
