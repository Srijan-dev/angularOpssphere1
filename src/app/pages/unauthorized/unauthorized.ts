import { Component } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-unauthorized',

  // Import standalone Angular modules
  // required by this component.
  imports: [
    RouterLink,
    MatIconModule
  ],

  templateUrl: './unauthorized.html',
  styleUrl: './unauthorized.scss',
  standalone: true
})
export class Unauthorized {

  /*
   * This component intentionally contains
   * no business logic.
   *
   * Its responsibility is simply to inform
   * the user that they don't have permission
   * to access the requested resource.
   *
   * If required in the future, we can display
   * the page name (Reports, Employees, etc.)
   * dynamically by passing route data.
   */

}