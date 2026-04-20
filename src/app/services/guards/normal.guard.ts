import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../auth.service';

export const normalGuard: CanActivateFn = (route, state) => {
  const authService=inject(AuthService);
  const router=inject(Router);

  if(authService.isLoggedIn() && (authService.hasRole('ROLE_NORMAL') || authService.hasRole('ROLE_ADMIN'))){
      return true;
  }

  router.navigate(['/login']);
  return false;
};
