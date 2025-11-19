import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { MessageService } from 'primeng/api';
import { ToastModule } from 'primeng/toast';
import { MedicineService } from '../../../services/medicine.service';
import { MedicineI } from '../../../models/medicine.model';

@Component({
  selector: 'app-update-medicine',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, ButtonModule, InputTextModule, ToastModule],
  templateUrl: './updatemedicine.html',
  styleUrl: './updatemedicine.css',
  providers: [MessageService]
})
export class UpdateMedicineComponent implements OnInit {
  form: FormGroup;
  loading = false;
  medicineId: number = 0;

  statusOptions = [
    { label: 'Activo', value: 'ACTIVE' },
    { label: 'Inactivo', value: 'INACTIVE' }
  ];

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private route: ActivatedRoute,
    private medicineService: MedicineService,
    private messageService: MessageService
  ) {
    this.form = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      description: ['', [Validators.required, Validators.minLength(3)]],
      stock: [0, [Validators.required, Validators.min(0)]],
      price: [0, [Validators.required, Validators.min(0)]],
      status: ['ACTIVE', Validators.required]
    });
  }

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.medicineId = parseInt(id);
      this.loadMedicine();
    }
  }

  loadMedicine(): void {
    this.loading = true;
    this.medicineService.getMedicineById(this.medicineId).subscribe({
      next: (medicine) => {
        this.form.patchValue(medicine);
        this.loading = false;
      },
      error: (err) => {
        console.error('Error loading medicine:', err);
        this.messageService.add({ severity: 'error', summary: 'Error', detail: 'No se pudo cargar el medicamento' });
        this.loading = false;
      }
    });
  }

  submit(): void {
    if (this.form.valid) {
      this.loading = true;
      this.medicineService.updateMedicine(this.medicineId, this.form.value).subscribe({
        next: () => {
          this.messageService.add({ severity: 'success', summary: 'Éxito', detail: 'Medicamento actualizado correctamente' });
          setTimeout(() => this.router.navigate(['/medicines']), 1000);
        },
        error: (err) => {
          console.error('Error updating medicine:', err);
          this.messageService.add({ severity: 'error', summary: 'Error', detail: 'No se pudo actualizar el medicamento' });
          this.loading = false;
        }
      });
    } else {
      this.markFormGroupTouched();
      this.messageService.add({ severity: 'warn', summary: 'Advertencia', detail: 'Complete todos los campos requeridos' });
    }
  }

  cancelar(): void {
    this.router.navigate(['/medicines']);
  }

  private markFormGroupTouched(): void {
    Object.values(this.form.controls).forEach(control => control.markAsTouched());
  }

  getFieldError(fieldName: string): string {
    const field = this.form.get(fieldName);
    if (field?.errors && field.touched) {
      if (field.errors['required']) return `${fieldName} es requerido`;
      if (field.errors['minlength']) return `Mínimo ${field.errors['minlength'].requiredLength} caracteres`;
      if (field.errors['min']) return `Debe ser mayor o igual a ${field.errors['min'].min}`;
    }
    return '';
  }
}
