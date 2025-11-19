import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { SelectModule } from 'primeng/select';
import { MessageService } from 'primeng/api';
import { ToastModule } from 'primeng/toast';

import { AppointmentService } from '../../../services/appointment.service';
import { PetService } from '../../../services/pet.service';
import { VeterinarianService } from '../../../services/veterinarian.service';

import { PetI } from '../../../models/pet.model';
import { VeterinarianI } from '../../../models/veterinarian.model';

@Component({
  selector: 'app-create-appointment',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, ButtonModule, InputTextModule, SelectModule, ToastModule],
  templateUrl: './createappointment.html',
  styleUrl: './createappointment.css',
  providers: [MessageService]
})
export class CreateAppointmentComponent implements OnInit {
  form: FormGroup;
  loading = false;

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
    private appointmentService: AppointmentService,
    private petService: PetService,
    private veterinarianService: VeterinarianService,
    private messageService: MessageService
  ) {
    this.form = this.fb.group({
      pet_id: [null, Validators.required],
      veterinarian_id: [null, Validators.required],
      date: ['', Validators.required],
      reason: ['', [Validators.required, Validators.minLength(3)]],
      status: ['programado', Validators.required]
    });
  }

  ngOnInit(): void {
    this.loadPets();
    this.loadVeterinarians();
  }

  loadPets(): void {
    this.petService.getAllPets().subscribe({
      next: (res: PetI[]) => {
        console.log("PETS RESPONSE:", res);
        this.pets = res;
      }
    });
  }

  loadVeterinarians(): void {
    this.veterinarianService.getAllVeterinarians().subscribe({
      next: (res: VeterinarianI[]) => {
        console.log("VETS RESPONSE:", res);
        this.veterinarians = res;
      }
    });
  }

  submit(): void {
    if (this.form.valid) {
      this.loading = true;
      this.appointmentService.createAppointment(this.form.value).subscribe({
        next: () => {
          this.messageService.add({
            severity: 'success',
            summary: 'Éxito',
            detail: 'Cita creada correctamente'
          });
          setTimeout(() => {
            this.router.navigate(['/appointments']);
          }, 1000);
        },
        error: () => {
          this.messageService.add({
            severity: 'error',
            summary: 'Error',
            detail: 'No se pudo crear la cita'
          });
          this.loading = false;
        }
      });
    } else {
      this.markFormGroupTouched();
      this.messageService.add({
        severity: 'warn',
        summary: 'Advertencia',
        detail: 'Complete todos los campos requeridos'
      });
    }
  }

  cancelar(): void {
    this.router.navigate(['/appointments']);
  }

  private markFormGroupTouched(): void {
    Object.values(this.form.controls).forEach(control => control.markAsTouched());
  }

  getFieldError(fieldName: string): string {
    const field = this.form.get(fieldName);
    if (field?.errors && field.touched) {
      if (field.errors['required']) return `${fieldName} es requerido`;
      if (field.errors['minlength']) return `Mínimo ${field.errors['minlength'].requiredLength} caracteres`;
    }
    return '';
  }
}
