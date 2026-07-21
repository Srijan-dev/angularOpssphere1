import { inject } from '@angular/core';
import {
  ActivatedRouteSnapshot,
  CanActivateFn,
  Router,
  RouterStateSnapshot
} from '@angular/router';

import { AuthService } from '../auth/auth.service';

export const authGuard: CanActivateFn = (
  route: ActivatedRouteSnapshot,
  state: RouterStateSnapshot
) => {

  // Service responsible for authentication
  // and role-based authorization.
  const authService = inject(AuthService);

  // Router is used to redirect users
  // when they are not authorized.
  const router = inject(Router);

  // Ensure the user is authenticated before
  // allowing access to any protected route.
  if (!authService.isLoggedIn()) {

    // Redirect to the Keycloak login page.
    authService.login();

    return false;
  }

  // Read the list of allowed roles from
  // the current route configuration.
  //
  // Example:
  // data: {
  //   roles: ['Admin', 'Manager']
  // }
  const allowedRoles = route.data['roles'] as string[] | undefined;

  // If a route does not define any roles,
  // allow every authenticated user to access it.
  if (!allowedRoles || allowedRoles.length === 0) {
    return true;
  }

  // Check whether the current user has
  // at least one of the allowed roles.
  const hasPermission = allowedRoles.some(role =>
    authService.hasRole(role)
  );

  // If the user is authenticated but lacks
  // the required role, deny access and
  // redirect them to the Unauthorized page.
  if (!hasPermission) {

    console.warn(
      `Access denied for '${state.url}'. User does not have the required role.`
    );

    router.navigate(['/unauthorized']);

    return false;
  }

  // Authentication and authorization
  // have both passed successfully.
  return true;
};