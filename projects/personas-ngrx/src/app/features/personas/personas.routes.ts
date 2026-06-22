import { Routes } from '@angular/router';
import { provideEffects } from '@ngrx/effects';
import { provideState } from '@ngrx/store';
import { personaFeature } from './application/store/reducers/persona.reducer';
import { PersonaEffects } from './application/store/effects/persona.effects';
import { authGuard } from '../../core/guards/auth.guards';

export const PERSONAS_ROUTES: Routes = [
  {
    path: '',

    providers: [
      provideState(personaFeature), // 👈 ✅ ESTO ES LO CORRECTO
      provideEffects([PersonaEffects]),
    ],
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
