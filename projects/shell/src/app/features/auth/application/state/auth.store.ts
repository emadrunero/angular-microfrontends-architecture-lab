import { Injectable, computed, effect, signal } from '@angular/core';

import { User } from '../../domain/models/user.model';

@Injectable({
  providedIn: 'root',
})
export class AuthStore {
  readonly token = signal<string | null>(null);
  readonly currentUser = signal<User | null>(null);
  readonly loading = signal(false);
  readonly error = signal<string | null>(null);
  readonly roles = signal<string[]>([]);
  readonly permissions = signal<string[]>([]);
  readonly isAuthenticated = computed(() => !!this.token());
  readonly isAdmin = computed(() => this.roles().includes('ADMIN'));
  readonly username = computed(() => this.currentUser()?.username ?? '');

  constructor() {
    effect(() => {
      console.log('[AUTH STORE]', {
        user: this.currentUser(),

        authenticated: this.isAuthenticated(),

        roles: this.roles(),
      });
    });
  }

  setLoading(value: boolean): void {
    this.loading.set(value);
  }

  setError(error: string | null): void {
    this.error.set(error);
  }

  setToken(token: string | null): void {
    this.token.set(token);
  }

  setUser(user: User | null): void {
    this.currentUser.set(user);
  }

  setRoles(roles: string[]): void {
    this.roles.set(roles);
  }

  clear(): void {
    this.token.set(null);
    this.currentUser.set(null);
    this.roles.set([]);
    this.permissions.set([]);
    this.loading.set(false);
    this.error.set(null);
  }
}
