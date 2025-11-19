import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { SelectModule } from 'primeng/select';
import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';

import { LaboratoryService } from '../../../services/laboratory.service';
import { PetService } from '../../../services/pet.service';
import { LaboratoryI } from '../../../models/laboratory.model';
import { PetI } from '../../../models/pet.model';

@Component({
  selector: 'app-create-laboratory',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, ButtonModule, InputTextModule, SelectModule, ToastModule],
  templateUrl: './createlaboratories.html',
  styleUrl: './createlaboratories.css',
  providers: [MessageService]
})
export class CreateLaboratoryComponent implements OnInit {
  form: FormGroup;
  loading = false;

  pets: { label: string; value: number }[] = [];
  statusOptions = [
    { label: 'Activo', value: 'ACTIVE' },
    { label: 'Inactivo', value: 'INACTIVE' }
  ];

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private labService: LaboratoryService,
    private petService: PetService,
    private messageService: MessageService
  ) {
    this.form = this.fb.group({
      pet_id: [null, Validators.required],
      test_name: ['', [Validators.required, Validators.minLength(3)]],
      result: ['', [Validators.required, Validators.minLength(2)]],
      date: ['', Validators.required],
      status: ['ACTIVE', Validators.required]
    });
  }

  ngOnInit(): void {
    this.loadPets();
  }

  loadPets(): void {
    this.petService.getAllPets().subscribe({
      next: (res: PetI[]) => {
        this.pets = res.map(p => ({ label: p.name, value: p.id! }));
      },
      error: (err) => console.error('Error loading pets:', err)
    });
  }

  submit(): void {
    if (this.form.valid) {
      this.loading = true;
      this.labService.createLaboratory(this.form.value).subscribe({
        next: () => {
          this.messageService.add({ severity: 'success', summary: 'Éxito', detail: 'Laboratorio creado correctamente' });
          setTimeout(() => this.router.navigate(['/laboratories']), 1000);
        },
        error: (err) => {
          console.error('Error creating laboratory:', err);
          this.messageService.add({ severity: 'error', summary: 'Error', detail: 'No se pudo crear el laboratorio' });
          this.loading = false;
        }
      });
    } else {
      this.markFormGroupTouched();
      this.messageService.add({ severity: 'warn', summary: 'Advertencia', detail: 'Complete todos los campos requeridos' });
    }
  }

  cancelar(): void {
    this.router.navigate(['/laboratories']);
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
