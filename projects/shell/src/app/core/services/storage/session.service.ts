import { Injectable, inject } from '@angular/core';

import { AuthStore } from '../../../features/auth/application/state/auth.store';
import { TokenService } from './token.service';

@Injectable({
  providedIn: 'root',
})
export class SessionService {
  private readonly tokenService = inject(TokenService);

  private readonly authStore = inject(AuthStore);

  restore(): void {
    const token = this.tokenService.get();

    if (!token) {
      return;
    }

    this.authStore.token.set(token);
  }

  isAuthenticated(): boolean {
    return !!this.authStore.token();
  }

  logout(): void {
    this.tokenService.remove();

    this.authStore.clear();
  }
}
