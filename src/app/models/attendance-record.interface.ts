export interface AttendanceRecord {
  employeeId: number;
  date: Date;
  status: 'Present' | 'Absent';
}
