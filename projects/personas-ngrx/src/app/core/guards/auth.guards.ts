import { CanActivateFn } from '@angular/router';

export const authGuard: CanActivateFn = () => {

  const token = localStorage.getItem('token');

  if (!token) {
    window.location.href = 'http://localhost:4200/login';
    return false;
  }

  return true;
};
