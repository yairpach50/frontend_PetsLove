import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormArray, ReactiveFormsModule, Validators } from '@angular/forms'; // Importar FormArray
import { Router } from '@angular/router';

import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { SelectModule } from 'primeng/select';
import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';
import { CardModule } from 'primeng/card'; // Opcional para estilo
import { DividerModule } from 'primeng/divider'; // Opcional

import { PrescriptionService } from '../../../services/prescription.service';
import { AppointmentService } from '../../../services/appointment.service';
import { MedicineService } from '../../../services/medicine.service'; // ¡Importar servicio de medicinas!

@Component({
  selector: 'app-create-prescription',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, ButtonModule, InputTextModule, SelectModule, ToastModule, CardModule, DividerModule],
  templateUrl: './createprescription.html',
  styleUrls: ['./createprescription.css'],
  providers: [MessageService]
})
export class CreatePrescriptionComponent implements OnInit {

  form: FormGroup;
  loading = false;

  appointments: { label: string; value: number }[] = [];
  medicinesList: { label: string; value: number }[] = []; // Lista para el select de medicinas

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private prescriptionService: PrescriptionService,
    private appointmentService: AppointmentService,
    private medicineService: MedicineService, // Inyectar servicio
    private messageService: MessageService
  ) {
    this.form = this.fb.group({
      name: ['', Validators.required],
      notes: [''],
      appointment_id: [null, Validators.required],
      medicines: this.fb.array([]) // Inicializamos el FormArray vacío
    });
  }

  ngOnInit(): void {
    this.loadAppointments();
    this.loadMedicines(); // Cargar medicinas al iniciar
  }

  // Getter para acceder fácilmente al FormArray desde el HTML
  get medicinesArray(): FormArray {
    return this.form.get('medicines') as FormArray;
  }

  // Método para crear una fila de medicamento
  newMedicineGroup(): FormGroup {
    return this.fb.group({
      medicine_id: [null, Validators.required],
      dosage: ['', Validators.required],
      duration: [''],
      instructions: ['']
    });
  }

  // Añadir medicamento al array
  addMedicine(): void {
    this.medicinesArray.push(this.newMedicineGroup());
  }

  // Eliminar medicamento del array
  removeMedicine(index: number): void {
    this.medicinesArray.removeAt(index);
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

  loadMedicines(): void {
    this.medicineService.getAllMedicines().subscribe({
      next: (res) => {
        // Filtramos solo las activas y con stock si es necesario
        this.medicinesList = res.map(m => ({
          label: `${m.name} (Stock: ${m.stock})`,
          value: Number(m.id)
        }));
      },
      error: (err) => console.error(err)
    });
  }

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.messageService.add({ severity: 'warn', summary: 'Atención', detail: 'Complete todos los campos requeridos' });
      return;
    }

    this.loading = true;

    this.prescriptionService.createPrescription(this.form.value).subscribe({
      next: () => {
        this.messageService.add({ severity: 'success', summary: 'Éxito', detail: 'Prescripción creada correctamente' });
        setTimeout(() => this.router.navigate(['/prescriptions']), 1000);
      },
      error: (err) => {
        console.error(err);
        this.messageService.add({ severity: 'error', summary: 'Error', detail: 'No se pudo crear la prescripción' });
        this.loading = false;
      }
    });
  }

  cancelar(): void {
    this.router.navigate(['/prescriptions']);
  }
}