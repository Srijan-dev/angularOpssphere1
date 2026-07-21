import { Component } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { PageHeader } from '../../shared/components/page-header/page-header';
import { EmployeeTable } from './components/employee-table/employee-table';

@Component({
  selector: 'app-employees',

  imports: [
    MatButtonModule, PageHeader, EmployeeTable
  ],

  templateUrl: './employees.html',

  styleUrl: './employees.scss'
})
export class Employees {

  /*
   * This component serves as the landing page
   * for the Employee Management module.
   *
   * Initially it displays:
   *  - Page heading
   *  - Subtitle
   *  - Primary action button
   *
   * The employee table, forms, dialogs,
   * and business logic will be added
   * incrementally as we build the module.
   */

}