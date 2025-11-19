import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ProcedureI } from '../models/procedure.model';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root'
})
export class ProcedureService {

  private baseUrl = 'http://localhost:4000/api/procedures';

  constructor(
    private http: HttpClient,
    private authService: AuthService
  ) {}

  private getHeaders(): HttpHeaders {
      let headers = new HttpHeaders();
      const token = this.authService.getToken();
      if (token) {
        headers = headers.set('Authorization', `Bearer ${token}`);
      }
      return headers;
    }

  getAllProcedures(): Observable<ProcedureI[]> {
    return this.http.get<ProcedureI[]>(this.baseUrl, { headers: this.getHeaders() });
  }

  getProcedureById(id: number): Observable<ProcedureI> {
    return this.http.get<ProcedureI>(`${this.baseUrl}/${id}`, { headers: this.getHeaders() });
  }

  createProcedure(procedure: ProcedureI): Observable<ProcedureI> {
    return this.http.post<ProcedureI>(this.baseUrl, procedure, { headers: this.getHeaders() });
  }

  updateProcedure(id: number, procedure: ProcedureI): Observable<ProcedureI> {
    return this.http.patch<ProcedureI>(`${this.baseUrl}/${id}`, procedure, { headers: this.getHeaders() });
  }

  deactivateProcedure(id: number): Observable<any> {
    return this.http.patch(
      `${this.baseUrl}/public/${id}/deactivate`,
      {},
      { headers: this.getHeaders() }
    );
  }

  deleteProcedure(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`, { headers: this.getHeaders() });
  }
}
