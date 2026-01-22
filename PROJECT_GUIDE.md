# Employee Attendance and Leave Management System

A **beginner-friendly Angular project** for learning Angular fundamentals including components, services, data binding, directives, and routing.

---

## 🎯 Project Overview

This is a **BASIC Angular application** built for educational purposes. It demonstrates:
- ✅ TypeScript interfaces
- ✅ Angular components
- ✅ Services with mock data
- ✅ Template-driven forms
- ✅ Data binding (*ngFor, *ngIf, event binding)
- ✅ Basic routing

**Note:** This project does NOT include authentication, backend integration, or advanced features.

---

## 📁 Project Structure

```
employee-attendance-system/
├── src/
│   ├── app/
│   │   ├── components/           # All Angular components
│   │   │   ├── dashboard/        # Dashboard with statistics
│   │   │   ├── employee-list/    # List of employees
│   │   │   ├── attendance-tracker/   # Mark attendance
│   │   │   ├── leave-request/    # Submit leave request form
│   │   │   └── leave-approval/   # Approve/reject leave requests
│   │   ├── models/               # TypeScript interfaces
│   │   │   ├── employee.interface.ts
│   │   │   ├── attendance-record.interface.ts
│   │   │   └── leave-request.interface.ts
│   │   ├── services/             # Angular services with mock data
│   │   │   ├── employee.ts       # Employee service
│   │   │   ├── attendance.ts     # Attendance service
│   │   │   └── leave.ts          # Leave service
│   │   ├── app.ts               # Main app component
│   │   ├── app.html             # App template with navigation
│   │   ├── app.css              # App styles
│   │   └── app.routes.ts        # Application routing
│   ├── index.html
│   ├── main.ts
│   └── styles.css               # Global styles
└── package.json
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or higher)
- Angular CLI (v21 or higher)

### Installation

1. **Navigate to the project folder:**
   ```bash
   cd employee-attendance-system
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Run the development server:**
   ```bash
   ng serve
   ```

4. **Open the browser:**
   Navigate to `http://localhost:4200/`

---

## 📚 Component Details

### 1. **Dashboard Component** (`dashboard/`)
**Purpose:** Displays key statistics about the system.

**Features:**
- Total number of employees
- Employees present today
- Pending leave requests count

**TypeScript:** Uses services to fetch data and display counts.

**HTML:** Simple card-based layout with statistics.

---

### 2. **Employee List Component** (`employee-list/`)
**Purpose:** Displays a list of all employees.

**Features:**
- Shows employee ID, name, department, and role
- Uses `*ngFor` directive to loop through employees

**TypeScript:** 
- Imports `EmployeeService` to fetch employee data
- Stores employees in an array

**HTML:** 
- Table structure displaying employee information
- Uses `*ngFor` to display each employee

---

### 3. **Attendance Tracker Component** (`attendance-tracker/`)
**Purpose:** Allows marking attendance for employees.

**Features:**
- List of employees with Present/Absent buttons
- Event binding to mark attendance
- Shows status after marking

**TypeScript:**
- Two methods: `markPresent()` and `markAbsent()`
- Calls `AttendanceService` to store attendance

**HTML:**
- Employee cards with action buttons
- Uses `(click)` event binding
- Conditional display using `*ngIf`

---

### 4. **Leave Request Component** (`leave-request/`)
**Purpose:** Submit leave requests using a form.

**Features:**
- Template-driven form with `ngModel`
- Employee selection dropdown
- Date inputs for start/end dates
- Text area for reason
- Form validation

**TypeScript:**
- Form model object to store form data
- `onSubmit()` method to handle form submission
- Calls `LeaveService` to add leave request

**HTML:**
- Form with `[(ngModel)]` two-way data binding
- Dropdown populated using `*ngFor`
- Submit button with `(ngSubmit)` event

---

### 5. **Leave Approval Component** (`leave-approval/`)
**Purpose:** View and manage leave requests.

**Features:**
- Display all leave requests
- Approve/Reject buttons for pending requests
- Color-coded status (Pending, Approved, Rejected)

**TypeScript:**
- `approveRequest()` and `rejectRequest()` methods
- Calls `LeaveService` to update status

**HTML:**
- Cards displaying leave request details
- Conditional buttons using `*ngIf`
- Dynamic CSS classes using `[ngClass]`

---

## 🗂️ TypeScript Interfaces

### **Employee Interface** (`models/employee.interface.ts`)
```typescript
export interface Employee {
  id: number;
  name: string;
  department: string;
  role: string;
}
```

### **AttendanceRecord Interface** (`models/attendance-record.interface.ts`)
```typescript
export interface AttendanceRecord {
  employeeId: number;
  date: Date;
  status: 'Present' | 'Absent';
}
```

### **LeaveRequest Interface** (`models/leave-request.interface.ts`)
```typescript
export interface LeaveRequest {
  id: number;
  employeeId: number;
  startDate: Date;
  endDate: Date;
  reason: string;
  status: 'Pending' | 'Approved' | 'Rejected';
}
```

---

## 🛠️ Services Explained

### **EmployeeService** (`services/employee.ts`)
**Purpose:** Manages employee data.

**Methods:**
- `getEmployees()` - Returns all employees
- `getEmployeeById(id)` - Returns a specific employee
- `getTotalEmployees()` - Returns employee count

**Mock Data:** Contains 5 sample employees.

---

### **AttendanceService** (`services/attendance.ts`)
**Purpose:** Manages attendance records.

**Methods:**
- `getAttendanceRecords()` - Returns all attendance records
- `markAttendance(employeeId, status)` - Marks attendance
- `getTodayPresentCount()` - Returns count of present employees today

**Mock Data:** Contains sample attendance records.

---

### **LeaveService** (`services/leave.ts`)
**Purpose:** Manages leave requests.

**Methods:**
- `getLeaveRequests()` - Returns all leave requests
- `getPendingLeaveRequests()` - Returns only pending requests
- `addLeaveRequest(request)` - Adds a new leave request
- `approveLeaveRequest(id)` - Approves a request
- `rejectLeaveRequest(id)` - Rejects a request
- `getPendingCount()` - Returns count of pending requests

**Mock Data:** Contains 2 sample leave requests.

---

## 🎨 Styling

- **Simple CSS** - No complex frameworks
- **Clean and modern design**
- **Responsive layout** - Works on mobile devices
- **Color-coded status** - Easy visual feedback
- **Hover effects** - Interactive buttons

---

## 🧩 Angular Concepts Used

### **1. Data Binding**
- **Interpolation:** `{{ employee.name }}`
- **Property Binding:** `[value]="employee.id"`
- **Event Binding:** `(click)="markPresent()"`
- **Two-way Binding:** `[(ngModel)]="leaveForm.reason"`

### **2. Directives**
- `*ngFor` - Loop through arrays
- `*ngIf` - Conditional display
- `[ngClass]` - Dynamic CSS classes
- `routerLink` - Navigation
- `routerLinkActive` - Active link styling

### **3. Routing**
- Dashboard route: `/dashboard`
- Employee list: `/employees`
- Attendance: `/attendance`
- Leave request: `/leave-request`
- Leave approval: `/leave-approval`

### **4. Forms**
- **Template-driven forms** with `FormsModule`
- Form validation
- Form submission

### **5. Services**
- Dependency injection
- Shared data across components
- Business logic separation

---

## 📝 How to Extend This Project

### **Beginner Tasks:**
1. Add more employees to the mock data
2. Change the color scheme
3. Add a "Delete Employee" button
4. Show attendance history for each employee

### **Intermediate Tasks:**
1. Add form validation with error messages
2. Create an "Edit Employee" feature
3. Add filters (e.g., filter by department)
4. Store data in browser's localStorage

### **Advanced Tasks:**
1. Connect to a real backend API
2. Add authentication and login
3. Create charts/graphs for attendance statistics
4. Export data to CSV/Excel

---

## 🚨 Common Issues & Solutions

### **Issue 1: Can't run `ng serve`**
**Solution:** Make sure Angular CLI is installed:
```bash
npm install -g @angular/cli
```

### **Issue 2: Port 4200 is already in use**
**Solution:** Run on a different port:
```bash
ng serve --port 4300
```

### **Issue 3: Module not found errors**
**Solution:** Reinstall dependencies:
```bash
npm install
```

---

## 📖 Learning Resources

- [Angular Official Documentation](https://angular.dev)
- [Angular Tutorial for Beginners](https://angular.dev/tutorials)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)

---

## ✅ Key Takeaways

After completing this project, you should understand:
- ✅ How to create Angular components
- ✅ How to use services for data management
- ✅ How to implement routing
- ✅ How to use Angular directives
- ✅ How to create and use TypeScript interfaces
- ✅ How to build template-driven forms
- ✅ How to pass data between components and services

---

## 📜 License

This project is for educational purposes only.

---

## 👨‍💻 Author

Created as a learning project for understanding Angular basics.

---

**Happy Coding! 🎉**
