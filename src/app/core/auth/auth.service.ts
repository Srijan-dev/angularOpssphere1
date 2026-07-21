import { Injectable, inject } from '@angular/core';
import Keycloak from 'keycloak-js';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private keycloak = inject(Keycloak);

  /**
   * Returns true if the user is authenticated
   */
  isLoggedIn(): boolean {
    return this.keycloak.authenticated ?? false;
  }

  /**
   * Returns the logged-in user's username
   */
  getUsername(): string {
    return this.keycloak.tokenParsed?.['preferred_username'] ?? '';
  }

  /**
   * Returns the logged-in user's email
   */
  getEmail(): string {
    return this.keycloak.tokenParsed?.['email'] ?? '';
  }

  /**
   * Returns the user's full name
   */
  getName(): string {
    return this.keycloak.tokenParsed?.['name'] ?? '';
  }

  /**
   * Returns all realm roles
   */
  getRoles(): string[] {
    return this.keycloak.realmAccess?.roles ?? [];
  }

  /**
   * Check if user has a specific role
   */
  hasRole(role: string): boolean {
    return this.getRoles().includes(role);
  }

  /**
   * Returns the JWT Access Token
   */
  getToken(): string {
    return this.keycloak.token ?? '';
  }

  /**
   * Returns parsed JWT payload
   */
  getTokenParsed() {
    return this.keycloak.tokenParsed;
  }

  /**
   * Logout
   */
  logout(): Promise<void> {
    return this.keycloak.logout({
      redirectUri: window.location.origin
    });
  }

  /**
   * Login (useful if later we change onLoad to check-sso)
   */
  login(): Promise<void> {
    return this.keycloak.login();
  }

}