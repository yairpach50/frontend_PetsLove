import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { SelectModule } from 'primeng/select';
import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';

import { ProcedureService } from '../../../services/procedure.service';
import { AppointmentService } from '../../../services/appointment.service';
import { PetService } from '../../../services/pet.service';

@Component({
  selector: 'app-update-procedure',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, ButtonModule, InputTextModule, SelectModule, ToastModule],
  templateUrl: './updateprocedure.html',
  providers: [MessageService]
})
export class UpdateProcedureComponent implements OnInit {

  form: FormGroup;
  loading = false;
  id!: number;

  pets: { label: string; value: number }[] = [];
  appointments: { label: string; value: number }[] = [];

  statusOptions = [
    { label: 'Activo', value: 'ACTIVE' },
    { label: 'Inactivo', value: 'INACTIVE' }
  ];

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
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
      status: ['', Validators.required]
    });
  }

  ngOnInit(): void {
    this.id = Number(this.route.snapshot.paramMap.get('id'));
    this.loadPets();
    this.loadAppointments();
    this.loadProcedure();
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

  loadProcedure(): void {
    this.procedureService.getProcedureById(this.id).subscribe({
      next: (procedure) => {
        this.form.patchValue({
          pet_id: procedure.pet_id,
          appointment_id: procedure.appointment_id,
          name: procedure.name,
          description: procedure.description,
          date: new Date(procedure.date).toISOString().split('T')[0],
          status: procedure.status
        });
      },
      error: (err) => console.error('Error loading procedure', err)
    });
  }

  submit(): void {
    if (this.form.valid) {
      this.loading = true;
      this.procedureService.updateProcedure(this.id, this.form.value).subscribe({
        next: () => {
          this.messageService.add({ severity: 'success', summary: 'Éxito', detail: 'Procedimiento actualizado correctamente' });
          setTimeout(() => this.router.navigate(['/procedures']), 800);
        },
        error: () => {
          this.messageService.add({ severity: 'error', summary: 'Error', detail: 'No se pudo actualizar el procedimiento' });
          this.loading = false;
        }
      });
    }
  }

  cancelar(): void {
    this.router.navigate(['/procedures']);
  }
}
