import { effect, inject, Injectable } from '@angular/core';

import { catchError, EMPTY, finalize, Observable, tap } from 'rxjs';

import { PersonaStore } from '../state/persona.store';
import { PersonaRepository } from '../../infrastructure/repositories/persona.repository';
import { Persona } from '../../domain/models/persona.model';
import { NotificationService } from '../../../../shared/services/notificacion-service';
import { ErrorHandlerService } from '../../../../shared/services/error-handler.service';

@Injectable({
  providedIn: 'root',
})
export class PersonaFacade {
  private readonly store = inject(PersonaStore);
  private readonly repository = inject(PersonaRepository);
  private readonly notificacion = inject(NotificationService);
  private readonly errorHandler = inject(ErrorHandlerService);
  readonly personas = this.store.personas;
  readonly loading = this.store.loading;
  readonly total = this.store.total;
  readonly hasData = this.store.hasData;
  readonly currentPage = this.store.currentPage;
  readonly pageSize = this.store.pageSize;
  readonly totalPages = this.store.totalPages;
  readonly totalElements = this.store.totalElements;
  readonly selectedPersona = this.store.selectedPersona;
  readonly error = this.store.error;
  readonly success = this.store.success;

  constructor() {
    effect(() => {
      const page = this.store.currentPage();
      const size = this.store.pageSize();
      this.loadPersonasPage(page, size).subscribe();
    });
  }

  private executeRequest<T>(request$: Observable<T>): Observable<T> {
    this.store.loading.set(true);

    return request$.pipe(
      catchError((error) => {
        this.errorHandler.handle(error);
        return EMPTY;
      }),
      finalize(() => {
        this.store.loading.set(false);
      }),
    );
  }

  private emitirNotificacion(response: any) {
    if (response.success) {
      this.notificacion.success(response.message);
    } else {
      this.notificacion.error(response.message);
    }
  }

  loadPersonas() {
    return this.executeRequest(
      this.repository.findAll().pipe(
        tap((response) => {
          this.store.personas.set(response.data);
          this.emitirNotificacion(response);
        }),
      ),
    );
  }

  loadPersonasPage(page: number, size: number) {
    return this.executeRequest(
      this.repository.findPage(page, size).pipe(
        tap((response) => {
          this.emitirNotificacion(response);
          this.store.updatePage(response.data);
        }),
      ),
    );
  }
  loadPersona(id: number) {
    return this.executeRequest(
      this.repository.findById(id).pipe(
        tap((response) => {
          this.emitirNotificacion(response);

          this.store.selectedPersona.set(response.data);
        }),
      ),
    );
  }

  createPersona(persona: Persona) {
    return this.executeRequest(
      this.repository.create(persona).pipe(
        tap((response) => {
          this.emitirNotificacion(response);
          this.store.personas.update((personas) => [response.data, ...personas]);
          this.store.success.set(response.message);
        }),
      ),
    );
  }

  updatePersona(id: number, persona: Persona) {
    return this.executeRequest(
      this.repository.update(id, persona).pipe(
        tap((response) => {
          this.emitirNotificacion(response);
          this.store.personas.update((personas) => personas.map((p) => (p.id === id ? response.data : p)));
          this.store.success.set(response.message);
        }),
      ),
    );
  }
  deletePersona(id: number) {
    return this.executeRequest(
      this.repository.delete(id).pipe(
        tap((response) => {
          this.emitirNotificacion(response);
          this.store.personas.update((personas) => personas.filter((p) => p.id !== id));
          this.store.success.set(response.message);
        }),
      ),
    );
  }
  setPage(page: number): void {
    this.store.updateCurrentPage(page);
  }
}
