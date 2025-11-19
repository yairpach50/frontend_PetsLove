import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { AppointmentI } from '../models/appointment.model';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root'
})

export class AppointmentService {
  private baseUrl = 'http://localhost:4000/api/appointments';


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

 
  getAllAppointment(): Observable<AppointmentI[]> {
    return this.http.get<AppointmentI[]>(this.baseUrl, { headers: this.getHeaders() });
  }
  
  getAppointmentById(id: number): Observable<AppointmentI> {
    return this.http.get<AppointmentI>(`${this.baseUrl}/${id}`, { headers: this.getHeaders() });
  }

  createAppointment(appointment: AppointmentI): Observable<AppointmentI> {
    return this.http.post<AppointmentI>(this.baseUrl, appointment, { headers: this.getHeaders() });
  }

  updateAppointment(id: number, appointment: AppointmentI): Observable<AppointmentI> {
    return this.http.patch<AppointmentI>(`${this.baseUrl}/${id}`, appointment, { headers: this.getHeaders() });
  }

  completeAppointment(id: number): Observable<any> {
    return this.http.patch(`${this.baseUrl}/${id}/complete`, {}, { headers: this.getHeaders() });
  }

  cancelAppointment(id: number): Observable<any> {
  return this.http.patch(`${this.baseUrl}/${id}/cancel`, {}, { headers: this.getHeaders() });
}

  deleteAppointment(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`, { headers: this.getHeaders() });
  }
}