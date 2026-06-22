import { Injectable, inject } from '@angular/core';

import * as PersonaActions from '../store/actions/persona.actions';
import * as PersonaSelectors from '../store/selectors/persona.selectors';
import { firstValueFrom } from 'rxjs';
import { Persona } from '../../domain/models/persona.model';
import { Store } from '@ngrx/store';

@Injectable({
  providedIn: 'root',
})
export class PersonaFacade {
  private readonly store = inject(Store);

  readonly personas$ = this.store.select(PersonaSelectors.selectPersonas);

  readonly loading$ = this.store.select(PersonaSelectors.selectLoading);

  readonly currentPage$ = this.store.select(PersonaSelectors.selectCurrentPage);

  readonly totalPages$ = this.store.select(PersonaSelectors.selectTotalPages);

  readonly success$ = this.store.select(PersonaSelectors.selectSuccessMessage);

  readonly error$ = this.store.select(PersonaSelectors.selectErrorMessage);
  readonly validationErrors$ = this.store.select(PersonaSelectors.selectValidationErrors);



  readonly totalElements$ = this.store.select(
    PersonaSelectors.selectTotalElements,
  );

  loadPersonas(page: number, size: number): void {
    this.store.dispatch(
      PersonaActions.loadPersonasPage({
        page,
        size,
      }),
    );
  }
  setPage(page: number): void {
    this.store.dispatch(
      PersonaActions.setCurrentPage({
        page,
      }),
    );
  }

  async getCurrentPage(): Promise<number> {
    return await firstValueFrom(this.currentPage$);
  }
  async getTotalPages(): Promise<number> {
    return await firstValueFrom(this.totalPages$);
  }

  crearPersona(persona: Persona): void {
    this.store.dispatch(
      PersonaActions.crearPersona({
        persona,
      }),
    );
  }

  actualizarPersona(persona: Persona): void {
    this.store.dispatch(
      PersonaActions.actualizarPersona({
        persona,
      }),
    );
  }

  readonly selectedPersona$ = this.store.select(
    PersonaSelectors.selectSelectedPersona,
  );

  loadPersonaById(id: number): void {
    this.store.dispatch(PersonaActions.loadPersonaById({ id }));
  }
}
