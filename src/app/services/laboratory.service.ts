import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { LaboratoryI } from '../models/laboratory.model';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root'
})
export class LaboratoryService {
  private baseUrl = 'http://localhost:4000/api/laboratories';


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

  getAllLaboratories(): Observable<LaboratoryI[]> {
    return this.http.get<LaboratoryI[]>(this.baseUrl, { headers: this.getHeaders() });
  }

  getLaboratoryById(id: number): Observable<LaboratoryI> {
    return this.http.get<LaboratoryI>(`${this.baseUrl}/${id}`, { headers: this.getHeaders() });
  }

  createLaboratory(lab: LaboratoryI): Observable<LaboratoryI> {
    return this.http.post<LaboratoryI>(this.baseUrl, lab, { headers: this.getHeaders() });
  }

  updateLaboratory(id: number, lab: LaboratoryI): Observable<LaboratoryI> {
    return this.http.patch<LaboratoryI>(`${this.baseUrl}/${id}`, lab, { headers: this.getHeaders() });
  }

  deactivateLaboratory(id: number): Observable<any> {
    return this.http.patch(`${this.baseUrl}/${id}/deactivate`, {}, { headers: this.getHeaders() });
  }

  deleteLaboratory(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`, { headers: this.getHeaders() });
  }
}
