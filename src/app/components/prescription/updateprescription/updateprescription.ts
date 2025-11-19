import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';

import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { SelectModule } from 'primeng/select';
import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';

import { PrescriptionService } from '../../../services/prescription.service';
import { AppointmentService } from '../../../services/appointment.service';
import { PrescriptionI } from '../../../models/prescription.model';

@Component({
  selector: 'app-update-prescription',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, ButtonModule, InputTextModule, SelectModule, ToastModule],
  templateUrl: './updateprescription.html',
  styleUrls: ['./updateprescription.css'],
  providers: [MessageService]
})
export class UpdatePrescriptionComponent implements OnInit {

  form: FormGroup;
  loading = false;
  id!: number;

  appointments: { label: string; value: number }[] = [];

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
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
    this.id = Number(this.route.snapshot.paramMap.get('id'));
    this.loadAppointments();
    this.loadPrescription();
  }

  loadPrescription(): void {
    this.prescriptionService.getPrescriptionById(this.id).subscribe({
      next: (res: PrescriptionI) => {
        this.form.patchValue({
          name: res.name,
          notes: res.notes,
          appointment_id: res.appointment_id
        });
      },
      error: () => this.messageService.add({ severity: 'error', summary: 'Error', detail: 'Error al cargar la prescripción' })
    });
  }

  loadAppointments(): void {
    this.appointmentService.getAllAppointment().subscribe({
      next: (res) => {
        this.appointments = res.map(a => ({
          label: `${a.reason} - ${new Date(a.date).toLocaleDateString()}`,
          value: Number(a.id)
        }));
      }
    });
  }

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.loading = true;

    this.prescriptionService.updatePrescription(this.id, this.form.value).subscribe({
      next: () => {
        this.messageService.add({ severity: 'success', summary: 'Actualizado', detail: 'Prescripción modificada con éxito' });
        setTimeout(() => this.router.navigate(['/prescriptions']), 1000);
      },
      error: () => {
        this.messageService.add({ severity: 'error', summary: 'Error', detail: 'No se pudo actualizar la prescripción' });
        this.loading = false;
      }
    });
  }

  cancelar(): void {
    this.router.navigate(['/prescriptions']);
  }
}
