import { Pipe, PipeTransform } from '@angular/core';
import { AttendanceRecord } from '../models/attendance.interface';

// Filters attendance records by status ('Present' or 'Absent')
// Usage: records | attendanceFilter:'Present'
@Pipe({
  name: 'attendanceFilter',
  pure: false,
})
export class AttendanceFilterPipe implements PipeTransform {
  transform(records: AttendanceRecord[], status: string): AttendanceRecord[] {
    if (!status || status === 'All') {
      return records;
    }
    return records.filter(
      (record) => record.status.toLowerCase() === status.toLowerCase()
    );
  }
}
