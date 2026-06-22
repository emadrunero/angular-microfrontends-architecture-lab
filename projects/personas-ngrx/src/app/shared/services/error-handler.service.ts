// shared/services/error-handler.service.ts

import { Injectable, inject } from '@angular/core';
import { NotificationService } from './notificacion-service';

@Injectable({
  providedIn: 'root',
})
export class ErrorHandlerService {
  private readonly notification = inject(NotificationService);

  handle(error: unknown): void {
    const err = error as any;
    const message = err?.error?.message ?? err?.message ?? 'Ha ocurrido un error inesperado';
    this.notification.error(message);
  }
}
