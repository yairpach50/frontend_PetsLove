import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { SelectModule } from 'primeng/select';
import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';
import { VaccineService } from '../../../services/vaccine.service';
import { VaccineI } from '../../../models/vaccine.model';

@Component({
  selector: 'app-update-vaccine',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, ButtonModule, InputTextModule, SelectModule, ToastModule],
  templateUrl: './updatevaccine.html',
  styleUrl: './updatevaccine.css',
  providers: [MessageService]
})
export class UpdateVaccineComponent implements OnInit {
  form: FormGroup;
  loading = false;
  vaccineId!: number;

  statusOptions = [
    { label: 'Activo', value: 'ACTIVE' },
    { label: 'Inactivo', value: 'INACTIVE' }
  ];

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private vaccineService: VaccineService,
    private messageService: MessageService
  ) {
    this.form = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      description: ['', [Validators.required, Validators.minLength(3)]],
      manufacturer: ['', [Validators.required, Validators.minLength(2)]],
      status: ['ACTIVE', Validators.required]
    });
  }

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.vaccineId = parseInt(id, 10);
      this.loadVaccine();
    }
  }

  loadVaccine(): void {
    this.loading = true;
    this.vaccineService.getVaccineById(this.vaccineId).subscribe({
      next: (vaccine) => {
        this.form.patchValue(vaccine);
        this.loading = false;
      },
      error: (err) => {
        console.error('Error loading vaccine:', err);
        this.messageService.add({ severity: 'error', summary: 'Error', detail: 'No se pudo cargar la vacuna' });
        this.loading = false;
      }
    });
  }

  submit(): void {
    if (this.form.valid) {
      this.loading = true;
      this.vaccineService.updateVaccine(this.vaccineId, this.form.value).subscribe({
        next: () => {
          this.messageService.add({ severity: 'success', summary: 'Éxito', detail: 'Vacuna actualizada correctamente' });
          setTimeout(() => this.router.navigate(['/vaccines']), 1000);
        },
        error: (err) => {
          console.error('Error updating vaccine:', err);
          this.messageService.add({ severity: 'error', summary: 'Error', detail: 'No se pudo actualizar la vacuna' });
          this.loading = false;
        }
      });
    } else {
      this.markFormGroupTouched();
      this.messageService.add({ severity: 'warn', summary: 'Advertencia', detail: 'Complete todos los campos requeridos' });
    }
  }

  cancelar(): void {
    this.router.navigate(['/vaccines']);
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
