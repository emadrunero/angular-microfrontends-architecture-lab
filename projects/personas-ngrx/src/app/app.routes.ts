import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',

    loadChildren: () =>

      import('./features/personas/personas.routes').then(
        (m) => m.PERSONAS_ROUTES,
      ),
  },
];
