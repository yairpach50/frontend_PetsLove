import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { PaymentI } from '../models/payment.model';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root'
})
export class PaymentService {

  private baseUrl = 'http://localhost:4000/api/payments';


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

  getAllPayments(): Observable<PaymentI[]> {
    return this.http.get<PaymentI[]>(this.baseUrl, { headers: this.getHeaders() });
  }

  getPaymentById(id: number): Observable<PaymentI> {
    return this.http.get<PaymentI>(`${this.baseUrl}/${id}`, { headers: this.getHeaders() });
  }

  createPayment(payment: PaymentI): Observable<PaymentI> {
    return this.http.post<PaymentI>(this.baseUrl, payment, { headers: this.getHeaders() });
  }

  updatePayment(id: number, payment: PaymentI): Observable<PaymentI> {
    return this.http.patch<PaymentI>(`${this.baseUrl}/${id}`, payment, { headers: this.getHeaders() });
  }

  applyPayment(id: number): Observable<any> {
    return this.http.patch(
      `${this.baseUrl}/${id}/apply`,
      {},
      { headers: this.getHeaders() }
    );
  }

  cancelPayment(id: number): Observable<any> {
    return this.http.patch(
      `${this.baseUrl}/${id}/cancel`,
      {},
      { headers: this.getHeaders() }
    );
  }

  deletePayment(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`, { headers: this.getHeaders() });
  }
}
