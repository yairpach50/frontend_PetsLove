import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { PrescriptionI } from '../models/prescription.model';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root'
})
export class PrescriptionService {

  private baseUrl = 'http://localhost:4000/api/prescriptions';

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

  getAllPrescriptions(): Observable<PrescriptionI[]> {
    return this.http.get<PrescriptionI[]>(this.baseUrl, { headers: this.getHeaders() });
  }

  getPrescriptionById(id: number): Observable<PrescriptionI> {
    return this.http.get<PrescriptionI>(`${this.baseUrl}/${id}`, { headers: this.getHeaders() });
  }

  createPrescription(prescription: PrescriptionI): Observable<PrescriptionI> {
    return this.http.post<PrescriptionI>(this.baseUrl, prescription, { headers: this.getHeaders() });
  }

  updatePrescription(id: number, prescription: PrescriptionI): Observable<PrescriptionI> {
    return this.http.patch<PrescriptionI>(`${this.baseUrl}/${id}`, prescription, { headers: this.getHeaders() });
  }

  deletePrescription(id: number): Observable<any> {
    return this.http.delete(`${this.baseUrl}/${id}`, { headers: this.getHeaders() });
  }
}
