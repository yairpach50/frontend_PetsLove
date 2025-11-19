import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';

import { SelectModule } from 'primeng/select';
import { ButtonModule } from 'primeng/button';
import { ToastModule } from 'primeng/toast';
import { InputTextModule } from 'primeng/inputtext';
import { MessageService } from 'primeng/api';

import { VaccineApplicationService } from '../../../services/vaccineapplication.service';
import { PetService } from '../../../services/pet.service';
import { VaccineService } from '../../../services/vaccine.service';
import { AppointmentService } from '../../../services/appointment.service';

@Component({
  selector: 'app-create-vaccine-application',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, SelectModule, ButtonModule, ToastModule, InputTextModule],
  templateUrl: './createvaccineapplication.html',
  providers: [MessageService]
})
export class CreateVaccineApplicationComponent implements OnInit {

  form: FormGroup;
  loading = false;

  pets: { label: string; value: number }[] = [];
  vaccines: { label: string; value: number }[] = [];
  appointments: { label: string; value: number }[] = [];

  statusOptions = [
    { label: 'Aplicada', value: 'aplicada' },
    { label: 'Pendiente', value: 'pendiente' }
  ];

  constructor(
    private fb: FormBuilder,
    private vaccineAppService: VaccineApplicationService,
    private petService: PetService,
    private vaccineService: VaccineService,
    private appointmentService: AppointmentService,
    private router: Router,
    private messageService: MessageService
  ) {
    this.form = this.fb.group({
      pet_id: [null, Validators.required],
      vaccine_id: [null, Validators.required],
      appointment_id: [null, Validators.required],
      date: ['', Validators.required],
      dose: ['', Validators.required],
      status: ['', Validators.required]
    });
  }

  ngOnInit(): void {
    this.loadPets();
    this.loadVaccines();
    this.loadAppointments();
  }

  loadPets() {
    this.petService.getAllPets().subscribe(res => {
      this.pets = res.map(p => ({ label: p.name, value: p.id! }));
    });
  }

  loadVaccines() {
    this.vaccineService.getAllVaccines().subscribe(res => {
      this.vaccines = res.map(v => ({ label: v.name, value: v.id! }));
    });
  }

  loadAppointments() {
    this.appointmentService.getAllAppointment().subscribe(res => {
      this.appointments = res.map(a => ({
        label: `${a.reason} (${new Date(a.date).toLocaleDateString()})`,
        value: a.id!
      }));
    });
  }

  submit(): void {
    if (this.form.invalid) return;

    this.loading = true;
    this.vaccineAppService.createApplication(this.form.value).subscribe({
      next: () => {
        this.messageService.add({ severity: 'success', summary: 'Éxito', detail: 'Aplicación registrada' });
        setTimeout(() => this.router.navigate(['/vaccineapplications']), 800);
      },
      error: () => {
        this.messageService.add({ severity: 'error', summary: 'Error', detail: 'No se pudo registrar' });
        this.loading = false;
      }
    });
  }

  cancelar(): void {
    this.router.navigate(['/vaccineapplications']);
  }
}
