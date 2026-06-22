import { Routes } from '@angular/router';

export const AUTH_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('../auth/presentation/pages/login-page/login-page.component').then((c) => c.LoginPageComponent),
  },
];
