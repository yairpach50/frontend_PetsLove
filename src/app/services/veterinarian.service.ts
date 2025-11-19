import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { VeterinarianI } from '../models/veterinarian.model';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root'
})
export class VeterinarianService {

  private baseUrl = 'http://localhost:4000/api/veterinarians';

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
  

  getAllVeterinarians(): Observable<VeterinarianI[]> {
    return this.http.get<VeterinarianI[]>(this.baseUrl, { headers: this.getHeaders() });
  }

  getVeterinarianById(id: number): Observable<VeterinarianI> {
    return this.http.get<VeterinarianI>(`${this.baseUrl}/${id}`, { headers: this.getHeaders() });
  }

  createVeterinarian(vet: VeterinarianI): Observable<VeterinarianI> {
    return this.http.post<VeterinarianI>(this.baseUrl, vet, { headers: this.getHeaders() });
  }

  updateVeterinarian(id: number, vet: VeterinarianI): Observable<VeterinarianI> {
    return this.http.patch<VeterinarianI>(`${this.baseUrl}/${id}`, vet, { headers: this.getHeaders() });
  }

  deactivateVeterinarian(id: number): Observable<any> {
    return this.http.patch(
      `${this.baseUrl}/${id}/deactivate`,
      {},
      { headers: this.getHeaders() }
    );
  }

  deleteVeterinarian(id: number): Observable<any> {
    return this.http.delete(`${this.baseUrl}/${id}`, { headers: this.getHeaders() });
  }
}
