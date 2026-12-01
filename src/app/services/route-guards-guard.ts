import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { jwtDecode } from 'jwt-decode';
import { AuthService } from './auth-service';
import { Snackbar } from './snackbar';
import { GlobalConstants } from '../shared/global-constants';

interface JwtPayload {
  role?: string;
}

export const routeGuardsGuard: CanActivateFn = (route) => {
  const auth = inject(AuthService);
  const router = inject(Router);
  const snackBarService = inject(Snackbar);

  const expectedRoleArray: string[] = route.data['expectedRole'] ?? [];
  const token = localStorage.getItem('token');

  // 1. No token -> redirect to Home ('/')
  if (!token) {
    localStorage.clear();
    return router.createUrlTree(['/']);
  }

  // 2. Corrupted/expired token -> redirect to Home ('/')
  let tokenPayload: JwtPayload;
  try {
    tokenPayload = jwtDecode<JwtPayload>(token);
  } catch {
    localStorage.clear();
    return router.createUrlTree(['/']);
  }

  const userRole = tokenPayload?.role;
  const hasExpectedRole = !!userRole && expectedRoleArray.includes(userRole);

  // 3. Valid role & authenticated -> allow or redirect to dashboard
  if (userRole === 'user' || userRole === 'admin') {
    if (auth.isAuthenticated() && hasExpectedRole) {
      return true;
    }
    snackBarService.openSnackBar(GlobalConstants.unauthorized, GlobalConstants.error);
    return router.createUrlTree(['/cafe/dashboard']);
  }

  // 4. Unknown role -> clear storage and redirect to Home ('/')
  localStorage.clear();
  return router.createUrlTree(['/']);
};