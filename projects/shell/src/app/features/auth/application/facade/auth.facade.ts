import { Injectable, inject } from '@angular/core';
import { catchError, tap } from 'rxjs';
import { LoginRequest } from '../../domain/models/login-request.model';
import { AuthRepository } from '../../infrastructura/repositories/auth.repository';
import { AuthStore } from '../state/auth.store';
import { Router } from '@angular/router';
import { SessionService } from '../../../../core/services/storage/session.service';
import { TokenService } from '../../../../core/services/storage/token.service';
@Injectable({
  providedIn: 'root',
})
export class AuthFacade {
  private readonly store = inject(AuthStore);

  private readonly repository = inject(AuthRepository);

  readonly user = this.store.currentUser;

  readonly loading = this.store.loading;

  readonly isAuthenticated = this.store.isAuthenticated;

  readonly isAdmin = this.store.isAdmin;

  private readonly tokenService = inject(TokenService);

  private readonly sessionService = inject(SessionService);

  private readonly router = inject(Router);

  login(request: LoginRequest) {
    this.store.loading.set(true);
    this.store.error.set(null);


    return this.repository.login(request).pipe(
      tap((response) => {
        this.tokenService.save(response.token);
        this.store.token.set(response.token);
        this.store.currentUser.set({
          username: response.username,
          email: response.email,
          rol: response.rol,
        });

        this.store.roles.set([response.rol]);
        this.store.loading.set(false);
        this.router.navigate(['/']);
      }),

      catchError((error) => {
        this.store.error.set('Credenciales inválidas');
        this.store.loading.set(false);
        throw error;
      }),
    );
  }
}
