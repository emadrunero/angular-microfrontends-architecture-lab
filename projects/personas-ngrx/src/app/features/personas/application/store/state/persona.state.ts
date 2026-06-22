import { Persona } from '../../../domain/models/persona.model';

export interface PersonaState {
  personas: Persona[];
  loading: boolean;
  error: string | null;
  currentPage: number;
  pageSize: number;
  totalPages: number;
  totalElements: number;
  selectedPersona: Persona | null;
  success: string | null;
  validationErrors: Record<string, string> | null;
}

export const initialState: PersonaState = {
  personas: [],
  loading: false,
  error: null,
  currentPage: 0,
  pageSize: 10,
  totalPages: 0,
  totalElements: 0,
  selectedPersona: null,
  success: null,
  validationErrors: null,
};
