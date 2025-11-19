import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { VaccineI } from '../models/vaccine.model';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root'
})
export class VaccineService {
  private baseUrl = 'http://localhost:4000/api/vaccines';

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

  getAllVaccines(): Observable<VaccineI[]> {
    return this.http.get<VaccineI[]>(this.baseUrl, { headers: this.getHeaders() });
  }

  getVaccineById(id: number): Observable<VaccineI> {
    return this.http.get<VaccineI>(`${this.baseUrl}/${id}`, { headers: this.getHeaders() });
  }

  createVaccine(vaccine: VaccineI): Observable<VaccineI> {
    return this.http.post<VaccineI>(this.baseUrl, vaccine, { headers: this.getHeaders() });
  }

  updateVaccine(id: number, vaccine: VaccineI): Observable<VaccineI> {
    return this.http.patch<VaccineI>(`${this.baseUrl}/${id}`, vaccine, { headers: this.getHeaders() });
  }

  deactivateVaccine(id: number): Observable<any> {
    return this.http.patch(
      `${this.baseUrl}/${id}/deactivate`,
      {},
      { headers: this.getHeaders() }
    );
  }

  deleteVaccine(id: number): Observable<any> {
    return this.http.delete(`${this.baseUrl}/${id}`, { headers: this.getHeaders() });
  }
}
