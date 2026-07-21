import { ChangeDetectionStrategy, ChangeDetectorRef, Component, inject, signal } from '@angular/core';

import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { LayoutService } from '../../../core/layout/layout.service';
import { AuthService } from '../../../core/auth/auth.service';
import { async } from 'rxjs';
import { MatDividerModule } from '@angular/material/divider';
import { MatMenuModule } from '@angular/material/menu';
import { ActivatedRoute, NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs';
@Component({
  selector: 'app-header',

  imports: [MatToolbarModule, MatButtonModule, MatIconModule, MatMenuModule, MatDividerModule],

  templateUrl: './header.html',

  styleUrl: './header.scss',

  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Header {
  constructor(public layoutService: LayoutService) {
    // Listen for successful route changes.
    // Whenever the user navigates to a different page,
    // update the page title displayed in the header.
    this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe(() => {

        // Start from the root activated route.
        let route = this.activatedRoute;

        // Traverse down the route tree until we reach
        // the deepest active child route.
        // Example:
        // App
        //  └── app
        //        └── dashboard
        while (route.firstChild) {
          route = route.firstChild;
        }

        // Read the title from the route metadata.
        // If no title exists, display an empty string.
        this.pageTitle.set(route.snapshot.data['title'] || '');
        
      });
  }
  
  pageTitle = signal('');
  authService = inject(AuthService);
  private router = inject(Router);
  private activatedRoute = inject(ActivatedRoute);
}
