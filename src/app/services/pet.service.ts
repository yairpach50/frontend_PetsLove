import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { PetI } from '../models/pet.model';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root'
})
export class PetService {

  private baseUrl = 'http://localhost:4000/api/pets';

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

  getAllPets(): Observable<PetI[]> {
    return this.http.get<PetI[]>(this.baseUrl, { headers: this.getHeaders() });
  }

  getPetById(id: number): Observable<PetI> {
    return this.http.get<PetI>(`${this.baseUrl}/${id}`, { headers: this.getHeaders() });
  }

  createPet(pet: PetI): Observable<PetI> {
    return this.http.post<PetI>(this.baseUrl, pet, { headers: this.getHeaders() });
  }

  updatePet(id: number, pet: PetI): Observable<PetI> {
    return this.http.patch<PetI>(`${this.baseUrl}/${id}`, pet, { headers: this.getHeaders() });
  }

  deactivatePet(id: number): Observable<any> {
    return this.http.patch(
      `${this.baseUrl}/${id}/deactivate`,
      {},
      { headers: this.getHeaders() }
    );
  }

  deletePet(id: number): Observable<any> {
    return this.http.delete(`${this.baseUrl}/${id}`, { headers: this.getHeaders() });
  }
}
