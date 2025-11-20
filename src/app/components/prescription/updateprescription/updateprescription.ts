import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormArray, ReactiveFormsModule, Validators } from '@angular/forms'; // Importar FormArray
import { ActivatedRoute, Router } from '@angular/router';

import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { SelectModule } from 'primeng/select';
import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';
import { CardModule } from 'primeng/card';

import { PrescriptionService } from '../../../services/prescription.service';
import { AppointmentService } from '../../../services/appointment.service';
import { MedicineService } from '../../../services/medicine.service'; // Importar servicio de medicinas
import { PrescriptionI } from '../../../models/prescription.model';

@Component({
  selector: 'app-update-prescription',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, ButtonModule, InputTextModule, SelectModule, ToastModule, CardModule],
  templateUrl: './updateprescription.html',
  styleUrls: ['./updateprescription.css'],
  providers: [MessageService]
})
export class UpdatePrescriptionComponent implements OnInit {

  form: FormGroup;
  loading = false;
  id!: number;

  appointments: { label: string; value: number }[] = [];
  medicinesList: { label: string; value: number }[] = []; // Lista de opciones

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private prescriptionService: PrescriptionService,
    private appointmentService: AppointmentService,
    private medicineService: MedicineService, // Inyectar
    private messageService: MessageService
  ) {
    this.form = this.fb.group({
      name: ['', Validators.required],
      notes: [''],
      appointment_id: [null, Validators.required],
      medicines: this.fb.array([]) // Array inicializado vacío
    });
  }

  ngOnInit(): void {
    this.id = Number(this.route.snapshot.paramMap.get('id'));
    this.loadAppointments();
    this.loadMedicines(); // Cargar catálogo de medicinas
    this.loadPrescription(); // Cargar datos de la receta
  }

  // Getter para el HTML
  get medicinesArray(): FormArray {
    return this.form.get('medicines') as FormArray;
  }

  // Crear grupo para una fila
  newMedicineGroup(data: any = null): FormGroup {
    return this.fb.group({
      medicine_id: [data ? data.medicine_id : null, Validators.required],
      dosage: [data ? data.dosage : '', Validators.required],
      duration: [data ? data.duration : ''],
      instructions: [data ? data.instructions : '']
    });
  }

  addMedicine(): void {
    this.medicinesArray.push(this.newMedicineGroup());
  }

  removeMedicine(index: number): void {
    this.medicinesArray.removeAt(index);
  }

  loadPrescription(): void {
    this.prescriptionService.getPrescriptionById(this.id).subscribe({
      next: (res: PrescriptionI) => {
        // 1. Cargar datos simples
        this.form.patchValue({
          name: res.name,
          notes: res.notes,
          appointment_id: res.appointment_id
        });

        // 2. Cargar medicamentos existentes
        if (res.medicamentos && res.medicamentos.length > 0) {
            // Limpiamos por si acaso
            this.medicinesArray.clear(); 

            res.medicamentos.forEach((med: any) => {
                // Mapeamos la estructura extraña de sequelize al formulario
                // med tiene: { id, name, PrescriptionMedicine: { dosage, duration... } }
                const formGroup = this.newMedicineGroup({
                    medicine_id: med.id, // El ID del medicamento
                    dosage: med.PrescriptionMedicine.dosage,
                    duration: med.PrescriptionMedicine.duration,
                    instructions: med.PrescriptionMedicine.instructions
                });
                this.medicinesArray.push(formGroup);
            });
        }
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

  loadMedicines(): void {
    this.medicineService.getAllMedicines().subscribe({
      next: (res) => {
        this.medicinesList = res.map(m => ({
          label: `${m.name} (Stock: ${m.stock})`,
          value: Number(m.id)
        }));
      }
    });
  }

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.messageService.add({ severity: 'warn', summary: 'Atención', detail: 'Complete los campos requeridos' });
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