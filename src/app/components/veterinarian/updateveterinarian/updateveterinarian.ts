import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { SelectModule } from 'primeng/select';
import { MessageService } from 'primeng/api';
import { ToastModule } from 'primeng/toast';
import { VeterinarianService } from '../../../services/veterinarian.service';

@Component({
  selector: 'app-update-veterinarian',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, ButtonModule, InputTextModule, SelectModule, ToastModule],
  templateUrl: './updateveterinarian.html',
  styleUrl: './updateveterinarian.css',
  providers: [MessageService]
})
export class UpdateVeterinarianComponent implements OnInit {
  form: FormGroup;
  loading = false;
  veterinarianId!: number;

  statusOptions = [
    { label: 'Activo', value: 'ACTIVE' },
    { label: 'Inactivo', value: 'INACTIVE' }
  ];

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private route: ActivatedRoute,
    private veterinarianService: VeterinarianService,
    private messageService: MessageService
  ) {
    this.form = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      specialty: ['', [Validators.required, Validators.minLength(3)]],
      phone: ['', [Validators.required, Validators.pattern(/^\d{10,15}$/)]],
      email: ['', [Validators.required, Validators.email]],
      status: ['ACTIVE', Validators.required]
    });
  }

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.veterinarianId = parseInt(id);
      this.loadVeterinarian();
    }
  }

  loadVeterinarian(): void {
    this.loading = true;
    this.veterinarianService.getVeterinarianById(this.veterinarianId).subscribe({
      next: (vet) => {
        this.form.patchValue(vet);
        this.loading = false;
      },
      error: (err) => {
        console.error('Error loading veterinarian:', err);
        this.messageService.add({ severity: 'error', summary: 'Error', detail: 'Error al cargar el veterinario' });
        this.loading = false;
      }
    });
  }

  submit(): void {
    if (this.form.valid) {
      this.loading = true;
      this.veterinarianService.updateVeterinarian(this.veterinarianId, this.form.value).subscribe({
        next: () => {
          this.messageService.add({ severity: 'success', summary: 'Éxito', detail: 'Veterinario actualizado correctamente' });
          setTimeout(() => this.router.navigate(['/veterinarians']), 1000);
        },
        error: (err) => {
          console.error('Error updating veterinarian:', err);
          this.messageService.add({ severity: 'error', summary: 'Error', detail: 'No se pudo actualizar el veterinario' });
          this.loading = false;
        }
      });
    } else {
      this.markFormGroupTouched();
      this.messageService.add({ severity: 'warn', summary: 'Advertencia', detail: 'Complete todos los campos requeridos' });
    }
  }

  cancelar(): void {
    this.router.navigate(['/veterinarians']);
  }

  private markFormGroupTouched(): void {
    Object.values(this.form.controls).forEach(control => control.markAsTouched());
  }

  getFieldError(fieldName: string): string {
    const field = this.form.get(fieldName);
    if (field?.errors && field.touched) {
      if (field.errors['required']) return `${fieldName} es requerido`;
      if (field.errors['minlength']) return `Mínimo ${field.errors['minlength'].requiredLength} caracteres`;
      if (field.errors['pattern']) return 'Formato no válido';
      if (field.errors['email']) return 'Email no válido';
    }
    return '';
  }
}
