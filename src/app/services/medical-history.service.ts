import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { MedicalHistoryI } from '../models/medical-history.model';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root'
})
export class MedicalHistoryService {
  private baseUrl = 'http://localhost:4000/api/medical-histories';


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

  getAllHistories(): Observable<MedicalHistoryI[]> {
    return this.http.get<MedicalHistoryI[]>(this.baseUrl, { headers: this.getHeaders() });
  }

  getHistoryById(id: number): Observable<MedicalHistoryI> {
    return this.http.get<MedicalHistoryI>(`${this.baseUrl}/${id}`, { headers: this.getHeaders() });
  }

  createHistory(history: MedicalHistoryI): Observable<MedicalHistoryI> {
    return this.http.post<MedicalHistoryI>(this.baseUrl, history, { headers: this.getHeaders() });
  }

  updateHistory(id: number, history: MedicalHistoryI): Observable<MedicalHistoryI> {
    return this.http.patch<MedicalHistoryI>(`${this.baseUrl}/${id}`, history, { headers: this.getHeaders() });
  }

  deactivateHistory(id: number): Observable<any> {
    return this.http.patch(`${this.baseUrl}/${id}/deactivate`,{},{ headers: this.getHeaders() });
  }

  deleteHistory(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`, { headers: this.getHeaders() });
  }
}
