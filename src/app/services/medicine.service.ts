import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { MedicineI } from '../models/medicine.model';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root'
})
export class MedicineService {
  private baseUrl = 'http://localhost:4000/api/medicines';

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


  getAllMedicines(): Observable<MedicineI[]> {
    return this.http.get<MedicineI[]>(this.baseUrl, { headers: this.getHeaders() });
  }

  getMedicineById(id: number): Observable<MedicineI> {
    return this.http.get<MedicineI>(`${this.baseUrl}/${id}`, { headers: this.getHeaders() });
  }

  createMedicine(medicine: MedicineI): Observable<MedicineI> {
    return this.http.post<MedicineI>(this.baseUrl, medicine, { headers: this.getHeaders() });
  }

  updateMedicine(id: number, medicine: MedicineI): Observable<MedicineI> {
    return this.http.patch<MedicineI>(`${this.baseUrl}/${id}`, medicine, { headers: this.getHeaders() });
  }

  deactivateMedicine(id: number): Observable<any> {
  return this.http.patch(
    `${this.baseUrl}/${id}/deactivate`,
    {},
    { headers: this.getHeaders() }
  );
}

  deleteMedicine(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`, { headers: this.getHeaders() });
  }
}
