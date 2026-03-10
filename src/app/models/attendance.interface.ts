// Attendance record model — each record has a unique id for CRUD operations
export interface AttendanceRecord {
  id: number;
  employeeId: number;
  date: string;
  status: 'Present' | 'Absent';
}
