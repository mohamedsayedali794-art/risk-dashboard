import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const backloginGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);
  const accessToken = localStorage.getItem('accessToken');

  if(accessToken) {
    router.parseUrl('/dashboard');
  }


  return true;
};
