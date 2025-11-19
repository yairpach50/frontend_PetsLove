import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { SelectModule } from 'primeng/select';
import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';

import { PaymentService } from '../../../services/payment.service';
import { AppointmentService } from '../../../services/appointment.service';

@Component({
  selector: 'app-create-payment',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, ButtonModule, InputTextModule, SelectModule, ToastModule],
  templateUrl: './createpayment.html',
  providers: [MessageService]
})
export class CreatePaymentComponent implements OnInit {

  form: FormGroup;
  loading = false;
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
    private router: Router,
    private paymentService: PaymentService,
    private appointmentService: AppointmentService,
    private messageService: MessageService
  ) {
    this.form = this.fb.group({
      appointment_id: [null, Validators.required],
      amount: [0, Validators.required],
      method: ['efectivo', Validators.required],
      date: ['', Validators.required],
      status: ['pagado', Validators.required]
    });
  }

  ngOnInit(): void {
    this.loadAppointments();
  }

  loadAppointments(): void {
  this.appointmentService.getAllAppointment().subscribe({
    next: (appointments) => {
      this.appointments = appointments.map(a => ({
        label: `${a.mascota?.name || 'Sin nombre'} - ${a.reason} - ${new Date(a.date).toLocaleDateString()}`,
        value: a.id!
      }));
    },
    error: (err) => console.error('Error loading appointments', err)
  });
}

  submit(): void {
    if (this.form.valid) {
      this.loading = true;
      this.paymentService.createPayment(this.form.value).subscribe({
        next: () => {
          this.messageService.add({ severity: 'success', summary: 'Éxito', detail: 'Pago registrado correctamente' });
          setTimeout(() => this.router.navigate(['/payments']), 800);
        },
        error: () => {
          this.messageService.add({ severity: 'error', summary: 'Error', detail: 'No se pudo registrar el pago' });
          this.loading = false;
        }
      });
    }
  }

  cancelar(): void {
    this.router.navigate(['/payments']);
  }
}
