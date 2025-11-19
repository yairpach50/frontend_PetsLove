import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { SelectModule } from 'primeng/select';
import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';

import { ProcedureService } from '../../../services/procedure.service';
import { AppointmentService } from '../../../services/appointment.service';
import { PetService } from '../../../services/pet.service';

@Component({
  selector: 'app-create-procedure',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, ButtonModule, InputTextModule, SelectModule, ToastModule],
  templateUrl: './createprocedure.html',
  providers: [MessageService]
})
export class CreateProcedureComponent implements OnInit {

  form: FormGroup;
  loading = false;

  pets: { label: string; value: number }[] = [];
  appointments: { label: string; value: number }[] = [];

  statusOptions = [
    { label: 'Activo', value: 'ACTIVE' },
    { label: 'Inactivo', value: 'INACTIVE' }
  ];

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private procedureService: ProcedureService,
    private appointmentService: AppointmentService,
    private petService: PetService,
    private messageService: MessageService
  ) {
    this.form = this.fb.group({
      pet_id: [null, Validators.required],
      appointment_id: [null, Validators.required],
      name: ['', Validators.required],
      description: ['', Validators.required],
      date: ['', Validators.required],
      status: ['ACTIVE', Validators.required]
    });
  }

  ngOnInit(): void {
    this.loadPets();
    this.loadAppointments();
  }

  loadPets(): void {
    this.petService.getAllPets().subscribe({
      next: (res) => {
        this.pets = res.map(p => ({
          label: p.name,
          value: p.id!
        }));
      },
      error: (err) => console.error('Error loading pets', err)
    });
  }

  loadAppointments(): void {
    this.appointmentService.getAllAppointment().subscribe({
      next: (appointments) => {
        this.appointments = appointments.map(a => ({
          label: `${a.mascota?.name || 'Mascota'} - ${a.reason} (${new Date(a.date).toLocaleDateString()})`,
          value: a.id!
        }));
      },
      error: (err) => console.error('Error loading appointments', err)
    });
  }

  submit(): void {
    if (this.form.valid) {
      this.loading = true;
      this.procedureService.createProcedure(this.form.value).subscribe({
        next: () => {
          this.messageService.add({ severity: 'success', summary: 'Éxito', detail: 'Procedimiento registrado correctamente' });
          setTimeout(() => this.router.navigate(['/procedures']), 800);
        },
        error: () => {
          this.messageService.add({ severity: 'error', summary: 'Error', detail: 'No se pudo registrar el procedimiento' });
          this.loading = false;
        }
      });
    }
  }

  cancelar(): void {
    this.router.navigate(['/procedures']);
  }
}
