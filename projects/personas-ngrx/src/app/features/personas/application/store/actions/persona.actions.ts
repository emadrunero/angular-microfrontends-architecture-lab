// persona.actions.ts
import { createAction, props } from '@ngrx/store';
import { PageResponse } from '../../../domain/models/page-response.model';
import { Persona } from '../../../domain/models/persona.model';
import { ApiResponse } from '../../../../../core/model/api-response.model';

export const loadPersonasPage = createAction(
  '[Persona] Load Personas Page',
  props<{ page: number; size: number }>(),
);

export const loadPersonasPageSuccess = createAction(
  '[Persona] Load Personas Page Success',
  props<{ pageResponse: PageResponse<Persona> }>(),
);

export const setCurrentPage = createAction(
  '[Persona] Set Current Page',
  props<{ page: number }>(),
);

export const crearPersona = createAction(
  '[Personas] Crear Persona',
  props<{ persona: Persona }>(),
);

export const crearPersonaSuccess = createAction(
  '[Personas] Crear Persona Success',
  props<{ persona: ApiResponse<Persona> }>(),
);

export const actualizarPersona = createAction(
  '[Personas] Actualizar Persona',
  props<{ persona: Persona }>(),
);

export const actualizarPersonaSuccess = createAction(
  '[Personas] Actualizar Persona Success',
  props<{ persona: ApiResponse<Persona> }>(),
);

export const seleccionarPersona = createAction(
  '[Personas] Seleccionar Persona',
  props<{ id: number }>(),
);

export const eliminarPersona = createAction(
  '[Personas] Eliminara Persona',
  props<{ persona: Persona }>(),
);

export const eliminarPersonaSuccess = createAction(
  '[Personas] Eliminar Persona Success',
  props<{ persona: ApiResponse<void> }>(),
);

export const loadPersonaById = createAction(
  '[Personas] Load Persona By Id',
  props<{ id: number }>(),
);

export const loadPersonaByIdSuccess = createAction(
  '[Personas] Load Persona By Id Success',
  props<{ persona: Persona }>(),
);

export const loadPersonasPageFailure = createAction(
  '[Persona] Load Personas Page Failure',
  props<{ error: string }>(),
);

export const crearPersonaFailure = createAction(
  '[Personas] Crear Persona Failure',
  props<{
    error: string;
    validationErrors?: Record<string, string>;
  }>(),
);

export const actualizarPersonaFailure = createAction(
  '[Personas] Actualizar Persona Failure',
  props<{
    error: string;
    validationErrors?: Record<string, string>;
  }>(),
);

export const eliminarPersonaFailure = createAction(
  '[Personas] Eliminara Persona Failure',
  props<{
    error: string;
    validationErrors?: Record<string, string>;
  }>(),
);

export const loadPersonaByIdFailure = createAction(
  '[Personas] Load Persona By Id Failure',
  props<{ error: string }>(),
);
