import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { VaccineApplicationI } from '../models/vaccineapplication.model';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root'
})
export class VaccineApplicationService {

  private apiUrl = 'http://localhost:4000/api/vaccine-applications';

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

  getAllApplications(): Observable<{ applications: VaccineApplicationI[] }> {
    return this.http.get<{ applications: VaccineApplicationI[] }>(this.apiUrl, { headers: this.getHeaders() });
  }

  getApplicationById(id: number): Observable<VaccineApplicationI> {
    return this.http.get<VaccineApplicationI>(`${this.apiUrl}/${id}`, { headers: this.getHeaders() });
  }

  createApplication(app: VaccineApplicationI): Observable<VaccineApplicationI> {
    return this.http.post<VaccineApplicationI>(this.apiUrl, app, { headers: this.getHeaders() });
  }

  updateApplication(id: number, app: VaccineApplicationI): Observable<VaccineApplicationI> {
    return this.http.patch<VaccineApplicationI>(`${this.apiUrl}/${id}`, app, { headers: this.getHeaders() });
  }

  markAsApplied(id: number): Observable<any> {
    return this.http.patch(
      `${this.apiUrl}/${id}/mark-as-applied`,
      {},
      { headers: this.getHeaders() }
    );
  }

  deleteApplication(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`, { headers: this.getHeaders() });
  }
}
