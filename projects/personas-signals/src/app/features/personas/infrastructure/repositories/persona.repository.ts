import { inject, Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Persona } from '../../domain/models/persona.model';
import { ApiResponse } from '../../../../core/model/api-response.model';
import { PageResponse } from '../../domain/models/page-response.model';
import { environment } from '../../../../../environment/environment';

const apiUrlGeneral = environment.apiUrl;
@Injectable({
  providedIn: 'root',
})
export class PersonaRepository {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = apiUrlGeneral + '/personas';

  findAll(): Observable<ApiResponse<Persona[]>> {

    return this.http.get<ApiResponse<Persona[]>>(this.apiUrl);
  }

  findPage(
    page: number,
    size: number,
  ): Observable<ApiResponse<PageResponse<Persona>>> {

    const params = new HttpParams().set('page', page).set('size', size);
    return this.http.get<ApiResponse<PageResponse<Persona>>>(
      this.apiUrl + '/page',
      { params },
    );
  }

  findById(id: number): Observable<ApiResponse<Persona>> {
    return this.http.get<ApiResponse<Persona>>(`${this.apiUrl}/${id}`);
  }

  create(persona: Persona): Observable<ApiResponse<Persona>> {
    return this.http.post<ApiResponse<Persona>>(this.apiUrl, persona);
  }

  update(id: number, persona: Persona): Observable<ApiResponse<Persona>> {
    return this.http.put<ApiResponse<Persona>>(`${this.apiUrl}/${id}`, persona);
  }

  delete(id: number): Observable<ApiResponse<void>> {
    return this.http.delete<ApiResponse<void>>(`${this.apiUrl}/${id}`);
  }
}
