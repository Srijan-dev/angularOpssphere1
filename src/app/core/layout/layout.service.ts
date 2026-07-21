import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class LayoutService {

  // Indicates whether the application is currently on a mobile device.
  readonly isMobile = signal(false);

  // Controls whether the sidebar is open or closed.
  readonly isSidebarOpen = signal(false);

  /**
   * Toggles the sidebar.
   *
   * Desktop:
   *  - Show / Hide sidebar
   *
   * Mobile:
   *  - Open / Close overlay drawer
   */
  toggleSidebar(): void {
    this.isSidebarOpen.update(open => !open);
  }

  /**
   * Opens the sidebar.
   */
  openSidebar(): void {
    this.isSidebarOpen.set(true);
  }

  /**
   * Closes the sidebar.
   */
  closeSidebar(): void {
    this.isSidebarOpen.set(false);
  }

  /**
   * Updates the current device type.
   *
   * Desktop  -> Sidebar opens automatically.
   * Mobile   -> Sidebar stays closed until the user opens it.
   */
  setMobile(isMobile: boolean): void {
    this.isMobile.set(isMobile);

    if (isMobile) {
      this.closeSidebar();
    } else {
      this.openSidebar();
    }
  }

  /**
   * Closes the sidebar after navigation on mobile devices.
   */
  handleNavigation(): void {
    if (this.isMobile()) {
      this.closeSidebar();
    }
  }
}