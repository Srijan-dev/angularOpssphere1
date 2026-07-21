export interface MenuItem {
  label: string;
  icon: string;
  route: string;
   // Roles allowed to see this menu item.
  // If omitted, the item is visible to everyone.
  roles: string[];
}