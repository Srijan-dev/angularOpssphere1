import { Routes } from '@angular/router';

export const routes: Routes = [

  // If user visits the root URL,
  // redirect them to the login page.
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  },

  // Public area of the application.
  // For now it only displays the Auth Layout.
  {
    path: 'login',
    loadComponent: () =>
      import('./layout/auth-layout/auth-layout')
        .then(m => m.AuthLayout),
        children: [
      {
        path: '',
        loadComponent: () =>
          import('./features/auth/pages/login/login')
            .then(m => m.Login)
      }
    ]
  },

  // Protected area of the application.
  // All authenticated pages will live here later.
  //Why do we keep /app instead of putting everything at the root?
  // Because all authenticated pages share the same layout (Header, Sidebar, Footer). Grouping them under /app makes it easy to apply a common layout, guards, and child routes. It also scales better as the application grows.
  
  {
    path: 'app',
    loadComponent: () =>
      import('./layout/main-layout/main-layout')
        .then(m => m.MainLayout),
        children: [

      {
        path: '',
        redirectTo: 'dashboard',
        pathMatch: 'full'
      },

      {
        path: 'dashboard',
        loadComponent: () =>
          import('./features/dashboard/pages/dashboard/dashboard')
            .then(m => m.Dashboard)
      }

    ]
  },

  // Catch any unknown URL.
  // Example: /abc123
  {
    path: '**',
    loadComponent: () =>
      import('./layout/error-layout/error-layout')
        .then(m => m.ErrorLayout)
  }

];