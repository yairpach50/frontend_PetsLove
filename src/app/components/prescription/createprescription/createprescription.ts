import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';

import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { SelectModule } from 'primeng/select';
import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';

import { PrescriptionService } from '../../../services/prescription.service';
import { AppointmentService } from '../../../services/appointment.service';

@Component({
  selector: 'app-create-prescription',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, ButtonModule, InputTextModule, SelectModule, ToastModule],
  templateUrl: './createprescription.html',
  styleUrls: ['./createprescription.css'],
  providers: [MessageService]
})
export class CreatePrescriptionComponent implements OnInit {

  form: FormGroup;
  loading = false;

  appointments: { label: string; value: number }[] = [];

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private prescriptionService: PrescriptionService,
    private appointmentService: AppointmentService,
    private messageService: MessageService
  ) {
    this.form = this.fb.group({
      name: ['', Validators.required],
      notes: [''],
      appointment_id: [null, Validators.required]
    });
  }

  ngOnInit(): void {
    this.loadAppointments();
  }

  loadAppointments(): void {
    this.appointmentService.getAllAppointment().subscribe({
      next: (res) => {
        this.appointments = res.map(a => ({
          label: `${a.reason} - ${new Date(a.date).toLocaleDateString()}`,
          value: Number(a.id)
        }));
      },
      error: (err) => console.error(err)
    });
  }

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.loading = true;

    this.prescriptionService.createPrescription(this.form.value).subscribe({
      next: () => {
        this.messageService.add({ severity: 'success', summary: 'Éxito', detail: 'Prescripción creada correctamente' });
        setTimeout(() => this.router.navigate(['/prescriptions']), 1000);
      },
      error: () => {
        this.messageService.add({ severity: 'error', summary: 'Error', detail: 'No se pudo crear la prescripción' });
        this.loading = false;
      }
    });
  }

  cancelar(): void {
    this.router.navigate(['/prescriptions']);
  }
}
