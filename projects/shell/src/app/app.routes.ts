import { loadRemoteModule } from '@angular-architects/native-federation';
import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';
import { guestGuard } from './core/guards/guest.guard';
import { LayoutComponent } from './layout/layout/layout.component';

export const routes: Routes = [
  {
    path: 'login',
    canActivate: [guestGuard],
    loadChildren: () =>
      import('./features/auth/auth.routes').then((m) => m.AUTH_ROUTES),
  },
  {
    path: '',
    component: LayoutComponent,
    canActivate: [authGuard],
    children: [
      {
        path: '',
        redirectTo: 'dashboard',
        pathMatch: 'full',
      },

      {
        path: 'dashboard',
        loadComponent: () =>
          import('../app/pages/dashboard/dashboard.component').then(
            (m) => m.DashboardComponent,
          ),
      },
      {
        path: 'signals',
        canActivate: [authGuard],
        loadChildren: () =>
          loadRemoteModule({
            remoteEntry: 'http://localhost:4201/remoteEntry.json',
            exposedModule: './Routes',
          }).then((m) => m.routes),
      },
      {
        path: 'ngrx',
        canActivate: [authGuard],
        loadChildren: () =>
          loadRemoteModule({
            remoteEntry: 'http://localhost:4202/remoteEntry.json',
            exposedModule: './Routes',
          }).then((m) => m.routes),
      },
    ],
  },

  {
    path: '**',
    redirectTo: 'dashboard',
  },
];
