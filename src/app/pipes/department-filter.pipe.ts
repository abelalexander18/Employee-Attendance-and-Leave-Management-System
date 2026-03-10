import { Pipe, PipeTransform } from '@angular/core';
import { Employee } from '../models/employee.interface';

// Filters an array of employees by department name
// Usage: employees | departmentFilter:'HR'
@Pipe({
  name: 'departmentFilter',
  pure: false,
})
export class DepartmentFilterPipe implements PipeTransform {
  transform(employees: Employee[], department: string): Employee[] {
    if (!department || department === 'All') {
      return employees;
    }
    return employees.filter(
      (emp) => emp.department.toLowerCase() === department.toLowerCase()
    );
  }
}
