import { inject, Injectable } from '@angular/core';

import { Actions, createEffect, ofType } from '@ngrx/effects';

import { catchError, map, mergeMap, of, switchMap, tap } from 'rxjs';

import * as PersonaActions from '../actions/persona.actions';
import { PersonaRepository } from '../../../infrastructure/repositories/persona.repository';
import { NotificationService } from '../../../../../shared/services/notificacion-service';
import { ApiResponse } from '../../../../../core/model/api-response.model';
import { Persona } from '../../../domain/models/persona.model';
import { Router } from '@angular/router';

@Injectable()
export class PersonaEffects {
  private readonly actions$ = inject(Actions);
  private readonly notificaciones$ = inject(NotificationService);
  private readonly router = inject(Router);
  private readonly repository = inject(PersonaRepository);

  loadPersonas$ = createEffect(() =>
    this.actions$.pipe(
      ofType(PersonaActions.loadPersonasPage),

      switchMap(({ page, size }) =>
        this.repository.findPage(page, size).pipe(
          map((response) =>
            PersonaActions.loadPersonasPageSuccess({
              pageResponse: response.data,
            }),
          ),

          catchError((error) =>
            of(
              PersonaActions.loadPersonasPageFailure({
                error: error.message,
              }),
            ),
          ),
        ),
      ),
    ),
  );

  changePage$ = createEffect(() =>
    this.actions$.pipe(
      ofType(PersonaActions.setCurrentPage),

      map(({ page }) =>
        PersonaActions.loadPersonasPage({
          page,
          size: 10,
        }),
      ),
    ),
  );

  crearPersona$ = createEffect(() =>
    this.actions$.pipe(
      ofType(PersonaActions.crearPersona),
      mergeMap(({ persona }) =>
        this.repository.create(persona).pipe(
          map((response: ApiResponse<Persona>) => {
            this.notificaciones$.success(response.message);
            return PersonaActions.crearPersonaSuccess({
              persona: response,
            });
          }),
          catchError((error) => {
            const response = error.error;

            return of(
              PersonaActions.crearPersonaFailure({
                error: response.message,
                validationErrors: response.data,
              }),
            );
          }),
        ),
      ),
    ),
  );

  crearPersonaRedirect$ = createEffect(
    () =>
      this.actions$.pipe(
        ofType(PersonaActions.crearPersonaSuccess),
        tap(() => {
          this.router.navigate(['/personas']);
        }),
      ),
    { dispatch: false },
  );

  actualizarPersona$ = createEffect(() =>
    this.actions$.pipe(
      ofType(PersonaActions.actualizarPersona),
      switchMap(({ persona }) =>
        this.repository.update(persona.id, persona).pipe(
          map((response) =>
            PersonaActions.actualizarPersonaSuccess({
              persona: response,
            }),
          ),
          catchError((error) => {
            const response = error.error;

            return of(
              PersonaActions.actualizarPersonaFailure({
                error: response.message,
                validationErrors: response.data,
              }),
            );
          }),
        ),
      ),
    ),
  );

  actualizarPersonaSuccessMessage$ = createEffect(
    () =>
      this.actions$.pipe(
        ofType(PersonaActions.actualizarPersonaSuccess),
        tap(({ persona }) => {
          this.notificaciones$.success(persona.message);
        }),
      ),
    { dispatch: false },
  );

  actualizarPersonaErrorMessage$ = createEffect(
    () =>
      this.actions$.pipe(
        ofType(PersonaActions.actualizarPersonaFailure),
        tap(({ error }) => {
          this.notificaciones$.error(error);
        }),
      ),
    { dispatch: false },
  );

  actualizarPersonaRedirect$ = createEffect(
    () =>
      this.actions$.pipe(
        ofType(PersonaActions.actualizarPersonaSuccess),
        tap(() => {
          this.router.navigate(['/personas']);
        }),
      ),
    { dispatch: false },
  );

  showSuccessMessage$ = createEffect(
    () =>
      this.actions$.pipe(
        ofType(PersonaActions.crearPersonaSuccess),
        tap(({ persona }) => {
          this.notificaciones$.success(persona.message);
        }),
      ),
    { dispatch: false },
  );

  showErrorMessage$ = createEffect(
    () =>
      this.actions$.pipe(
        ofType(PersonaActions.crearPersonaFailure),
        tap(({ error }) => {
          this.notificaciones$.error(error);
        }),
      ),
    { dispatch: false },
  );

  loadPersonaById$ = createEffect(() =>
    this.actions$.pipe(
      ofType(PersonaActions.loadPersonaById),

      switchMap(({ id }) =>
        this.repository.findById(id).pipe(
          map((response) =>
            PersonaActions.loadPersonaByIdSuccess({
              persona: response.data,
            }),
          ),

          catchError((error) =>
            of(
              PersonaActions.loadPersonaByIdFailure({
                error: error.message ?? 'Error obteniendo persona',
              }),
            ),
          ),
        ),
      ),
    ),
  );

  eliminarPersona$ = createEffect(() =>
    this.actions$.pipe(
      ofType(PersonaActions.eliminarPersona),
      switchMap(({ persona }) =>
        this.repository.delete(persona.id).pipe(
          map((response) =>
            PersonaActions.eliminarPersonaSuccess({
              persona: response,
            }),
          ),
          catchError((error) => {
            const response = error.error;

            return of(
              PersonaActions.eliminarPersonaFailure({
                error: response.message,
                validationErrors: response.data,
              }),
            );
          }),
        ),
      ),
    ),
  );
}
