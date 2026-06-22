import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { LoginRequest } from '../../domain/models/login-request.model';
import { LoginResponse } from '../../domain/models/login-response.model';
import { environment } from '../../../../../environments/environments';

const apiGeneral = environment.apiUrl;
@Injectable({
  providedIn: 'root',
})
export class AuthRepository {
  private readonly http = inject(HttpClient);

  private readonly api = apiGeneral + '/auth';

  login(request: LoginRequest): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${this.api}/login`, request);
  }
}
