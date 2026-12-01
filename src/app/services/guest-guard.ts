import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from './auth-service';

export const guestGuard: CanActivateFn = () => {
  const auth = inject(AuthService);
  const router = inject(Router);
  const token = localStorage.getItem('token');

  // Token exists and is valid -> keep user on dashboard
  if (token && auth.isAuthenticated()) {
    return router.createUrlTree(['/cafe/dashboard']);
  }

  // Token not found -> allow access to Home ('/')
  return true;
};