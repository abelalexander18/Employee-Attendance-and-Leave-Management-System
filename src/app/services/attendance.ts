import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { AttendanceRecord } from '../models/attendance.interface';

// Service for managing attendance records via REST API
@Injectable({
  providedIn: 'root',
})
export class AttendanceService {
  private apiUrl = 'http://localhost:3000/attendance';

  constructor(private http: HttpClient) {}

  // GET all attendance records
  getAttendanceRecords(): Observable<AttendanceRecord[]> {
    return this.http.get<AttendanceRecord[]>(this.apiUrl);
  }

  // GET attendance records for a specific employee
  getAttendanceByEmployee(employeeId: number): Observable<AttendanceRecord[]> {
    return this.http.get<AttendanceRecord[]>(`${this.apiUrl}?employeeId=${employeeId}`);
  }

  // POST — mark attendance for an employee
  markAttendance(employeeId: number, status: 'Present' | 'Absent'): Observable<AttendanceRecord> {
    const today = new Date().toISOString().split('T')[0];
    const record: Omit<AttendanceRecord, 'id'> = {
      employeeId,
      date: today,
      status,
    };
    return this.http.post<AttendanceRecord>(this.apiUrl, record);
  }

  // PUT — update an existing attendance record
  updateAttendance(record: AttendanceRecord): Observable<AttendanceRecord> {
    return this.http.put<AttendanceRecord>(`${this.apiUrl}/${record.id}`, record);
  }

  // GET count of employees present today
  getTodayPresentCount(): Observable<number> {
    const today = new Date().toISOString().split('T')[0];
    return this.http
      .get<AttendanceRecord[]>(`${this.apiUrl}?date=${today}&status=Present`)
      .pipe(map((records) => records.length));
  }
}
