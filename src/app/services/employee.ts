import { Injectable } from '@angular/core';
import { Employee } from '../models/employee.interface';

@Injectable({
  providedIn: 'root',
})
export class EmployeeService {
  
  private employees: Employee[] = [
    { id: 1, name: 'John Doe', department: 'IT', role: 'Developer' },
    { id: 2, name: 'Jane Smith', department: 'HR', role: 'HR Manager' },
    { id: 3, name: 'Mike Johnson', department: 'Sales', role: 'Sales Executive' },
    { id: 4, name: 'Sarah Williams', department: 'IT', role: 'Team Lead' },
    { id: 5, name: 'David Brown', department: 'Finance', role: 'Accountant' },
  ];

  private nextId = 6;

  constructor() { }

  getEmployees(): Employee[] {
    return this.employees;
  }

  getEmployeeById(id: number): Employee | undefined {
    return this.employees.find(emp => emp.id === id);
  }

  getTotalEmployees(): number {
    return this.employees.length;
  }

  addEmployee(employee: Omit<Employee, 'id'> & { id?: number | null }): void {
    const newEmployee: Employee = {
      id: employee.id && employee.id > 0 ? employee.id : this.nextId++,
      name: employee.name,
      department: employee.department,
      role: employee.role
    };
    this.employees.push(newEmployee);
    
    if (newEmployee.id >= this.nextId) {
      this.nextId = newEmployee.id + 1;
    }
  }

  removeEmployee(id: number): void {
    this.employees = this.employees.filter(emp => emp.id !== id);
  }
}
