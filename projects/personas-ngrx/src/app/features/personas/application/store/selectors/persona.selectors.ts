import { createFeatureSelector, createSelector } from '@ngrx/store';

import { PersonaState } from '../state/persona.state';

export const selectPersonaState =
  createFeatureSelector<PersonaState>('personas');

export const selectPersonas = createSelector(
  selectPersonaState,
  (state) => state.personas,
);

export const selectLoading = createSelector(
  selectPersonaState,
  (state) => state.loading,
);

export const selectCurrentPage = createSelector(
  selectPersonaState,
  (state) => state.currentPage,
);

export const selectTotalPages = createSelector(
  selectPersonaState,
  (state) => state.totalPages,
);

export const selectTotalElements = createSelector(
  selectPersonaState,
  (state) => state.totalElements,
);

export const selectSelectedPersona = createSelector(
  selectPersonaState,
  (state) => state.selectedPersona,
);

export const selectSuccessMessage = createSelector(
  selectPersonaState,
  (state) => state.success,
);

export const selectErrorMessage = createSelector(
  selectPersonaState,
  (state) => state.error,
);
export const selectValidationErrors = createSelector(
  selectPersonaState,
  (state) => state.validationErrors,
);
