import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { SelectModule } from 'primeng/select';
import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';

import { PaymentService } from '../../../services/payment.service';
import { AppointmentService } from '../../../services/appointment.service';

@Component({
  selector: 'app-update-payment',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, ButtonModule, InputTextModule, SelectModule, ToastModule],
  templateUrl: './updatepayment.html',
  providers: [MessageService]
})
export class UpdatePaymentComponent implements OnInit {

  form: FormGroup;
  loading = false;
  id!: number;
  appointments: { label: string; value: number }[] = [];

  methodOptions = [
    { label: 'Efectivo', value: 'efectivo' },
    { label: 'Tarjeta', value: 'tarjeta' },
    { label: 'Transferencia', value: 'transferencia' }
  ];

  statusOptions = [
    { label: 'Pagado', value: 'pagado' },
    { label: 'Pendiente', value: 'pendiente' },
    { label: 'Cancelado', value: 'cancelado' }
  ];

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private paymentService: PaymentService,
    private appointmentService: AppointmentService,
    private messageService: MessageService
  ) {
    this.form = this.fb.group({
      appointment_id: [null, Validators.required],
      amount: [0, Validators.required],
      method: ['', Validators.required],
      date: ['', Validators.required],
      status: ['', Validators.required]
    });
  }

  ngOnInit(): void {
    this.id = Number(this.route.snapshot.paramMap.get('id'));
    this.loadAppointments();
    this.loadPayment();
  }

  loadAppointments(): void {
    this.appointmentService.getAllAppointment().subscribe({
      next: (res) => {
        this.appointments = res.map(a => ({
        label: `${a.reason} (${new Date(a.date).toLocaleDateString()})`,
        value: a.id! 
      }));
      },
      error: (err) => console.error('Error loading appointments', err)
    });
  }

  loadPayment(): void {
    this.paymentService.getPaymentById(this.id).subscribe({
      next: (payment) => {
        this.form.patchValue({
          appointment_id: payment.appointment_id,
          amount: payment.amount,
          method: payment.method,
          date: new Date(payment.date).toISOString().split('T')[0],
          status: payment.status
        });
      },
      error: (err) => console.error('Error loading payment', err)
    });
  }

  submit(): void {
    if (this.form.valid) {
      this.loading = true;
      this.paymentService.updatePayment(this.id, this.form.value).subscribe({
        next: () => {
          this.messageService.add({ severity: 'success', summary: 'Éxito', detail: 'Pago actualizado correctamente' });
          setTimeout(() => this.router.navigate(['/payments']), 800);
        },
        error: () => {
          this.messageService.add({ severity: 'error', summary: 'Error', detail: 'No se pudo actualizar el pago' });
          this.loading = false;
        }
      });
    }
  }

  cancelar(): void {
    this.router.navigate(['/payments']);
  }
}
