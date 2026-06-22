import { Injectable, computed, signal } from '@angular/core';

import { Persona } from '../../domain/models/persona.model';
import { PageResponse } from '../../domain/models/page-response.model';

@Injectable({
  providedIn: 'root',
})
export class PersonaStore {
  readonly personas = signal<Persona[]>([]);
  readonly loading = signal(false);
  readonly error = signal<string | null>(null);
  readonly total = computed(() => this.totalElements());
  readonly currentPage = signal(0);
  readonly pageSize = signal(10);
  readonly totalPages = signal(0);
  readonly totalElements = signal(0);
  readonly hasData = computed(() => this.totalElements() > 0);
  readonly selectedPersona = signal<Persona | null>(null);
  readonly success = signal<string | null>(null);
  readonly isFirstPage = computed(() => this.currentPage() === 0);
  readonly isLastPage = computed(() => this.currentPage() + 1 >= this.totalPages());

  constructor() {}
  updatePage(page: PageResponse<Persona>) {
    this.personas.set(page.content);
    this.currentPage.set(page.number);
    this.totalPages.set(page.totalPages);
    this.totalElements.set(page.totalElements);
  }
  updateCurrentPage(page: number) {
    this.currentPage.set(page);
  }
}
