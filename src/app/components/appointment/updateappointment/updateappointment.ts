import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { SelectModule } from 'primeng/select';
import { MessageService } from 'primeng/api';
import { ToastModule } from 'primeng/toast';

import { AppointmentService } from '../../../services/appointment.service';
import { PetService } from '../../../services/pet.service';
import { VeterinarianService } from '../../../services/veterinarian.service';

import { AppointmentI } from '../../../models/appointment.model';
import { PetI } from '../../../models/pet.model';
import { VeterinarianI } from '../../../models/veterinarian.model';

@Component({
  selector: 'app-update-appointment',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, ButtonModule, InputTextModule, SelectModule, ToastModule],
  templateUrl: './updateappointment.html',
  styleUrl: './updateappointment.css',
  providers: [MessageService]
})
export class UpdateAppointmentComponent implements OnInit {

  form!: FormGroup;
  loading = false;
  appointmentId = 0;

  pets: PetI[] = [];
  veterinarians: VeterinarianI[] = [];

  statusOptions = [
    { label: 'Programado', value: 'programado' },
    { label: 'Completado', value: 'completado' },
    { label: 'Cancelado', value: 'cancelado' }
  ];

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private route: ActivatedRoute,
    private appointmentService: AppointmentService,
    private petService: PetService,
    private veterinarianService: VeterinarianService,
    private messageService: MessageService
  ) {}

  ngOnInit(): void {
    this.appointmentId = Number(this.route.snapshot.paramMap.get('id'));

    this.form = this.fb.group({
      pet_id: [null, Validators.required],
      veterinarian_id: [null, Validators.required],
      date: ['', Validators.required],
      reason: ['', [Validators.required, Validators.minLength(3)]],
      status: ['programado', Validators.required]
    });

    this.loadPets();
    this.loadVeterinarians();
    this.loadAppointment();
  }

  loadPets(): void {
    this.petService.getAllPets().subscribe({
      next: (res) => this.pets = res
    });
  }

  loadVeterinarians(): void {
    this.veterinarianService.getAllVeterinarians().subscribe({
      next: (res) => this.veterinarians = res
    });
  }

  loadAppointment(): void {
    this.loading = true;
    this.appointmentService.getAppointmentById(this.appointmentId).subscribe({
      next: (appointment: AppointmentI) => {
        this.form.patchValue(appointment);
        this.loading = false;
      },
      error: () => {
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'Error al cargar la cita'
        });
        this.loading = false;
      }
    });
  }

  submit(): void {
    if (this.form.invalid) {
      this.markFormGroupTouched();
      return;
    }

    this.loading = true;

    this.appointmentService.updateAppointment(this.appointmentId, this.form.value).subscribe({
      next: () => {
        this.messageService.add({
          severity: 'success',
          summary: 'Éxito',
          detail: 'Cita actualizada correctamente'
        });
        setTimeout(() => this.router.navigate(['/appointments']), 1000);
      },
      error: () => {
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'No se pudo actualizar la cita'
        });
        this.loading = false;
      }
    });
  }

  cancelar(): void {
    this.router.navigate(['/appointments']);
  }

  private markFormGroupTouched(): void {
    Object.values(this.form.controls).forEach(c => c.markAsTouched());
  }

  getFieldError(field: string): string {
    const control = this.form.get(field);
    if (control?.touched && control.errors) {
      if (control.errors['required']) return `${field} es requerido`;
      if (control.errors['minlength']) return `Mínimo ${control.errors['minlength'].requiredLength} caracteres`;
    }
    return '';
  }
}
