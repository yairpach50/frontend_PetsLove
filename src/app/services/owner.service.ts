import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { OwnerI } from '../models/owner.model';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root'
})
export class OwnerService {

  private baseUrl = 'http://localhost:4000/api/owners';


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

  getAllOwners(): Observable<OwnerI[]> {
    return this.http.get<OwnerI[]>(this.baseUrl, { headers: this.getHeaders() });
  }

  getOwnerById(id: number): Observable<OwnerI> {
    return this.http.get<OwnerI>(`${this.baseUrl}/${id}`, { headers: this.getHeaders() });
  }

  createOwner(owner: OwnerI): Observable<OwnerI> {
    return this.http.post<OwnerI>(this.baseUrl, owner, { headers: this.getHeaders() });
  }

  updateOwner(id: number, owner: OwnerI): Observable<OwnerI> {
    return this.http.patch<OwnerI>(`${this.baseUrl}/${id}`, owner, { headers: this.getHeaders() });
  }

  deactivateOwner(id: number): Observable<any> {
    return this.http.patch(
      `${this.baseUrl}/${id}/deactivate`,
      {},
      { headers: this.getHeaders() }
    );
  }

  deleteOwner(id: number): Observable<any> {
    return this.http.delete(`${this.baseUrl}/${id}`, { headers: this.getHeaders() });
  }
}
