
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';

interface Employee {
  id: string;
  name: string;
  email: string;
  department: string;
  position: string;
  status: 'Active' | 'Inactive' | 'On Leave';
  joiningDate: string;
}

@Component({
  selector: 'app-employee-list',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './employee-list.html',
  styleUrl: './employee-list.scss'
})
export class EmployeeList implements OnInit {

  employees: Employee[] = [];

  searchText = '';
  selectedDepartment = '';

  showForm = false;
  showViewModal = false;

  editingEmployeeId: string | null = null;
  selectedEmployee: Employee | null = null;

  employeeForm: Employee = this.emptyEmployee();

  departments = [
    'IT',
    'HR',
    'Finance',
    'Marketing',
    'Engineering',
    'Sales',
    'Operations'
  ];

  ngOnInit(): void {
    const savedEmployees = localStorage.getItem('employees');

    if (savedEmployees) {
      this.employees = JSON.parse(savedEmployees);
    } else {
      this.employees = [
        {
          id: 'EMP-001',
          name: 'Arun Kumar',
          email: 'arun@example.com',
          department: 'Engineering',
          position: 'Software Developer',
          status: 'Active',
          joiningDate: '2026-12-02'
        },
        {
          id: 'EMP-002',
          name: 'Priya Sharma',
          email: 'priya@example.com',
          department: 'HR',
          position: 'HR Manager',
          status: 'Active',
          joiningDate: '2026-11-28'
        },
        {
          id: 'EMP-003',
          name: 'Mohammed Ali',
          email: 'mohammed@example.com',
          department: 'Sales',
          position: 'Sales Executive',
          status: 'On Leave',
          joiningDate: '2026-11-25'
        },
        {
          id: 'EMP-004',
          name: 'Sneha Kumar',
          email: 'sneha@example.com',
          department: 'Finance',
          position: 'Accountant',
          status: 'Inactive',
          joiningDate: '2026-11-20'
        }
      ];

      this.saveToStorage();
    }
  }

  emptyEmployee(): Employee {
    return {
      id: '',
      name: '',
      email: '',
      department: '',
      position: '',
      status: 'Active',
      joiningDate: ''
    };
  }

  get filteredEmployees(): Employee[] {
    const search = this.searchText.trim().toLowerCase();

    return this.employees.filter(employee => {
      const matchesSearch =
        employee.name.toLowerCase().includes(search) ||
        employee.id.toLowerCase().includes(search) ||
        employee.email.toLowerCase().includes(search);

      const matchesDepartment =
        !this.selectedDepartment ||
        employee.department === this.selectedDepartment;

      return matchesSearch && matchesDepartment;
    });
  }

  get totalEmployees(): number {
    return this.employees.length;
  }

  get activeEmployees(): number {
    return this.employees.filter(e => e.status === 'Active').length;
  }

  get inactiveEmployees(): number {
    return this.employees.filter(e => e.status === 'Inactive').length;
  }

  get employeesOnLeave(): number {
    return this.employees.filter(e => e.status === 'On Leave').length;
  }

  openAddForm(): void {
    this.editingEmployeeId = null;
    this.employeeForm = this.emptyEmployee();
    this.showForm = true;
  }

  editEmployee(employee: Employee): void {
    this.editingEmployeeId = employee.id;
    this.employeeForm = { ...employee };
    this.showForm = true;
  }

  viewEmployee(employee: Employee): void {
    this.selectedEmployee = employee;
    this.showViewModal = true;
  }

  saveEmployee(): void {
    if (this.editingEmployeeId) {
      this.employees = this.employees.map(employee =>
        employee.id === this.editingEmployeeId
          ? { ...this.employeeForm, id: this.editingEmployeeId }
          : employee
      );
    } else {
      const newEmployee: Employee = {
        ...this.employeeForm,
        id: 'EMP-' + Date.now()
      };

      this.employees = [...this.employees, newEmployee];
    }

    this.saveToStorage();
    this.closeForm();
  }

  deleteEmployee(id: string): void {
    const confirmed = confirm(
      'Are you sure you want to delete this employee?'
    );

    if (confirmed) {
      this.employees = this.employees.filter(
        employee => employee.id !== id
      );

      this.saveToStorage();
    }
  }

  updateStatus(employee: Employee, status: Employee['status']): void {
    this.employees = this.employees.map(item =>
      item.id === employee.id
        ? { ...item, status }
        : item
    );

    this.saveToStorage();
  }

  closeForm(): void {
    this.showForm = false;
    this.editingEmployeeId = null;
    this.employeeForm = this.emptyEmployee();
  }

  closeViewModal(): void {
    this.showViewModal = false;
    this.selectedEmployee = null;
  }

  saveToStorage(): void {
    localStorage.setItem(
      'employees',
      JSON.stringify(this.employees)
    );
  }
}
