import { MenuItem } from "./layout-types";

export const MENU_ITEMS: MenuItem[] = [
  {
    label: 'Dashboard',
    icon: 'dashboard',
    route: '/app/dashboard',
    roles: ['Admin', 'Manager', 'Employee']
  },
  {
    label: 'Employees',
    icon: 'groups',
    route: '/app/employees',
    roles: ['Admin', 'Manager']
  },
  {
    label: 'Projects',
    icon: 'folder',
    route: '/app/projects',
    roles: ['Admin', 'Manager', 'Employee']
  },
  {
    label: 'Tasks',
    icon: 'task',
    route: '/app/tasks',
    roles: ['Admin', 'Manager', 'Employee']
  },
  {
    label: 'Reports',
    icon: 'analytics',
    route: '/app/reports',
    roles: ['Admin', 'Manager']
  }
];