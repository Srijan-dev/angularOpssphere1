import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  // if user succesfully logins from keyclock redirect them to app
  {
    path: '',
    redirectTo: 'app',
    pathMatch: 'full',
  },

  // Protected area of the application.
  // All authenticated pages will live here later.
  //Why do we keep /app instead of putting everything at the root?
  // Because all authenticated pages share the same layout (Header, Sidebar, Footer). Grouping them under /app makes it easy to apply a common layout, guards, and child routes. It also scales better as the application grows.

  {
    path: 'app',
    // Protect all child routes with the authGuard.
    canActivateChild: [authGuard],
    loadComponent: () => import('./layout/main-layout/main-layout').then((m) => m.MainLayout),
    children: [
      {
        path: '',
        redirectTo: 'dashboard',
        pathMatch: 'full',
      },

      {
        path: 'dashboard',
        loadComponent: () =>
          import('./features/dashboard/pages/dashboard/dashboard').then((m) => m.Dashboard),
        data: {
          title: 'Dashboard',
          roles: ['Admin', 'Manager', 'Employee'],
        },
      },
      {
        path: 'reports',
        loadComponent: () =>
          import('./features/dashboard/pages/dashboard/dashboard').then((m) => m.Dashboard),
        data: {
          title: 'Reports',
          roles: ['Admin', 'Manager'],
        },
      },
      {
        path: 'employees',

        loadComponent: () => import('./features/employees/employees').then((c) => c.Employees),

        data: {
          title: 'Employees',
          roles: ['Admin', 'Manager'],
        },
      },
    ],
  },
  {
    path: 'unauthorized',
    loadComponent: () => import('./pages/unauthorized/unauthorized').then((c) => c.Unauthorized),
    data: {
      title: 'Access Denied',
    },
  },

  // Catch any unknown URL.
  // Example: /abc123
  {
    path: '**',
    loadComponent: () => import('./layout/error-layout/error-layout').then((m) => m.ErrorLayout),
  },
];
