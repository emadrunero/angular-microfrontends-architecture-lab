import { createFeature, createReducer, on } from '@ngrx/store';

import * as PersonaActions from '../actions/persona.actions';

import { initialState } from '../state/persona.state';

export const personaFeature = createFeature({
  name: 'personas', // 👈 ESTA ES LA CLAVE

  reducer: createReducer(
    initialState,

    on(PersonaActions.loadPersonasPage, (state) => ({
      ...state,
      loading: true,
      error: null,
    })),

    on(PersonaActions.setCurrentPage, (state, { page }) => ({
      ...state,
      currentPage: page,
    })),

    on(PersonaActions.crearPersona, (state) => ({
      ...state,
      loading: true,
      error: null,
      success: null,
    })),

    on(PersonaActions.crearPersonaSuccess, (state, { persona }) => ({
      ...state,
      loading: false,
      personas: [...state.personas, persona.data],
      success: persona.message,
      error: null,
      validationErrors: null,
    })),

    on(
      PersonaActions.crearPersonaFailure,
      (state, { error, validationErrors }) => ({
        ...state,
        loading: false,
        success: null,
        error,
        validationErrors: validationErrors ?? null,
      }),
    ),

    on(PersonaActions.actualizarPersona, (state) => ({
      ...state,
      loading: true,
      error: null,
      success: null,
    })),

    on(PersonaActions.actualizarPersonaSuccess, (state, { persona }) => ({
      ...state,
      loading: false,
      validationErrors: null,
      personas: state.personas.map((p) =>
        p.id === persona.data.id ? persona.data : p,
      ),
    })),
    on(
      PersonaActions.actualizarPersonaFailure,
      (state, { error, validationErrors }) => ({
        ...state,
        loading: false,
        success: null,
        error,
        validationErrors: validationErrors ?? null,
      }),
    ),

    on(PersonaActions.loadPersonasPageSuccess, (state, { pageResponse }) => ({
      ...state,
      loading: false,
      personas: pageResponse.content,
      currentPage: pageResponse.number,
      totalPages: pageResponse.totalPages,
      totalElements: pageResponse.totalElements,
      error: null,
    })),

    on(PersonaActions.loadPersonasPageFailure, (state, { error }) => ({
      ...state,
      loading: false,
      error,
    })),
    on(PersonaActions.seleccionarPersona, (state, { id }) => ({
      ...state,
      selectedPersona: state.personas.find((p) => p.id === id) ?? null,
    })),
    on(PersonaActions.loadPersonaByIdSuccess, (state, { persona }) => ({
      ...state,
      selectedPersona: persona,
    })),
  ),
});
