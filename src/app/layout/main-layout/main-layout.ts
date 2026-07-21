import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { Header } from './header/header';
import { Sidebar } from './sidebar/sidebar';
import { MatSidenavModule } from '@angular/material/sidenav';
import { LayoutService } from '../../core/layout/layout.service';
import { BreakpointObserver, Breakpoints } from '@angular/cdk/layout';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { MatSidenavContainer } from '@angular/material/sidenav';
import { ViewChild } from '@angular/core';

@Component({
  selector: 'app-main-layout',

  imports: [
    Header,
    Sidebar,
    RouterOutlet,
    MatSidenavModule
  ],

  templateUrl: './main-layout.html',
  styleUrl: './main-layout.scss',

  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MainLayout {
  constructor() {
    this.breakpointObserver
    //Angular CDK already defines common breakpoints. Handset means phone
    .observe([Breakpoints.Handset])
    .pipe(takeUntilDestroyed())
    .subscribe(result => {
      //If: Width < Handset breakpoint then result.matches = true, else false
      this.layoutService.setMobile(result.matches);

    });
   }

private readonly breakpointObserver = inject(BreakpointObserver);

readonly layoutService = inject(LayoutService);
}