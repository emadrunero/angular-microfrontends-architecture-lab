import { Injectable, inject } from '@angular/core';
import { StorageService } from './storage.service';

@Injectable({
  providedIn: 'root',
})
export class TokenService {
  private readonly storage = inject(StorageService);

  private readonly TOKEN_KEY = 'token';

  save(token: string): void {
    this.storage.set(this.TOKEN_KEY, token);
  }

  get(): string | null {
    return this.storage.get(this.TOKEN_KEY);
  }

  remove(): void {
    this.storage.remove(this.TOKEN_KEY);
  }

  hasToken(): boolean {
    return !!this.get();
  }
}
