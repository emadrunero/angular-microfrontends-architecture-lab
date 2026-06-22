import { Routes } from '@angular/router';
import { authGuard } from '../../core/guards/auth.guards';

export const PERSONAS_ROUTES: Routes = [
  {
    path: '',
    canActivate: [authGuard],
    loadComponent: () =>
      import('../personas/presentation/pages/persona-list/persona-list.component').then(
        (c) => c.PersonaListComponent,
      ),
  },
  {
    path: 'nuevo',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./presentation/pages/persona-create/persona-create.component').then(
        (c) => c.PersonaCreateComponent,
      ),
  },
  {
    path: ':id/editar',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./presentation/pages/persona-edit/persona-edit.component').then(
        (c) => c.PersonaEditComponent,
      ),
  },
  {
    path: ':id',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./presentation/pages/persona-detail/persona-detail.component').then(
        (c) => c.PersonaDetailComponent,
      ),
  },
];
