import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';
import { MatDividerModule } from '@angular/material/divider';
import { MENU_ITEMS } from '../../../core/layout/menu-items';
import { LayoutService } from '../../../core/layout/layout.service';
import { AuthService } from '../../../core/auth/auth.service';

@Component({
  selector: 'app-sidebar',

  imports: [MatListModule, MatIconModule, RouterLink, RouterLinkActive, MatDividerModule],

  templateUrl: './sidebar.html',

  styleUrl: './sidebar.scss',

  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Sidebar {
  layoutService = inject(LayoutService);

  // Authentication service used to determine
  // which menu items the current user can access.
  authService = inject(AuthService);
  readonly menuItems = computed(() =>
  MENU_ITEMS.filter(menu =>
    menu.roles.some(role => this.authService.hasRole(role))
  )
);
  

}
