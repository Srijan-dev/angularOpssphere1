import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { Employee } from '../../models/employee.model';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { FormsModule } from '@angular/forms';
import { MatSelectModule } from '@angular/material/select';
import { MatSortModule } from '@angular/material/sort';

@Component({
  selector: 'app-employee-table',
  imports: [
    CommonModule,
    FormsModule,
    MatTableModule,
    MatButtonModule,
    MatIconModule,
    MatTooltipModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatSortModule
  ],
  templateUrl: './employee-table.html',
  styleUrls: ['./employee-table.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class EmployeeTable {
  /**
   * Defines the order in which columns
   * are rendered in the Angular Material table.
   *
   * To add or remove a column, update this array
   * and create the corresponding column definition
   * in the template.
   */
  searchText = signal('');
  readonly displayedColumns: string[] = ['name', 'email', 'department', 'role', 'status', 'actions'];

  readonly departments = ['Engineering', 'Human Resources', 'Finance'];

  /**
   * Available employee roles.
   *
   * Later these will come from the backend.
   */
  readonly roles = ['Admin', 'Manager', 'User'];

  readonly statuses = ['Active', 'Inactive']; 

  /**
   * Temporary mock data.
   *
   * During development we use static data.
   *
   * Later this will be replaced with data
   * fetched from EmployeeService using HttpClient.
   */
  employees = signal<Employee[]>([
    {
      id: 1,
      name: 'John Doe',
      email: 'john@example.com',
      department: 'Engineering',
      role: 'Admin',
      status: 'Active'
    },
    {
      id: 2,
      name: 'Sarah Smith',
      email: 'sarah@example.com',
      department: 'Human Resources',
      role: 'Manager',
      status: 'Inactive'
    },
    {
      id: 3,
      name: 'Michael Johnson',
      email: 'michael@example.com',
      department: 'Finance',
      role: 'User',
      status: 'Active'
    },
  ]);


  /**
   * Currently selected department.
   * Empty string means "All Departments".
   */
  departmentFilter = signal('');
  roleFilter = signal('');
  statusFilter = signal('');

  // Selected sort column.
readonly sortColumn = signal<keyof Employee | ''>('');

// Selected sort direction.
readonly sortDirection = signal<'asc' | 'desc' | ''>('');



  /**
 * Returns employees after applying
 * all active filters.
 *
 * Since this is a computed signal, Angular
 * automatically recalculates the list whenever
 * any dependent signal changes.
 */
readonly filteredEmployees = computed(() => {

  const search = this.searchText().trim().toLowerCase();
  const department = this.departmentFilter();
  const role = this.roleFilter();
  const status = this.statusFilter();

  return this.employees().filter(employee =>
    this.matchesSearch(employee, search) &&
    this.matchesDepartment(employee, department) &&
    this.matchesRole(employee, role) &&
    this.matchesStatus(employee, status)
  );

});

 /**
 * Returns true if the employee matches the search text.
 *
 * An empty search matches all employees.
 */
private matchesSearch(employee: Employee, search: string): boolean {

  return (
    !search ||
    employee.name.toLowerCase().includes(search) ||
    employee.email.toLowerCase().includes(search) ||
    employee.department.toLowerCase().includes(search) ||
    employee.role.toLowerCase().includes(search)
  );

}

private matchesStatus(employee: Employee, status: string): boolean {

  return (
    !status ||
    employee.status === status
  );
}
/**
 * Returns true if the employee belongs to
 * the selected department.
 *
 * An empty department means "All Departments".
 */
private matchesDepartment(employee: Employee, department: string): boolean {

  return (
    !department ||
    employee.department === department
  );

}

/**
 * Returns true if the employee belongs to
 * the selected role.
 *
 * An empty role means "All Roles".
 */
private matchesRole(employee: Employee, role: string): boolean {

  return (
    !role ||
    employee.role === role
  );

}

  editEmployee(employee: Employee): void {
    console.log('Edit Employee', employee);
  }

  deleteEmployee(employee: Employee): void {
    console.log('Delete Employee', employee);
  }

  /**
 * Resets all employee filters
 * to their default values.
 */
clearFilters(): void {

  this.searchText.set('');
  this.departmentFilter.set('');
  this.roleFilter.set('');
  this.statusFilter.set('');

}
}
