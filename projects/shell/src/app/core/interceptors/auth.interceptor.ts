import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';

import { TokenService } from '../services/storage/token.service';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  // No agregar Authorization al login
  if (req.url.includes('/auth/login')) {
    return next(req);
  }

  const tokenService = inject(TokenService);

  const token = tokenService.get();

  if (!token) {
    return next(req);
  }

  return next(
    req.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`,
      },
    }),
  );
};
