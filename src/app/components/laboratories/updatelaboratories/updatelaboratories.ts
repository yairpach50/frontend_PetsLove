import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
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
  selector: 'app-edit-laboratory',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, ButtonModule, InputTextModule, SelectModule, ToastModule],
  templateUrl: './updatelaboratories.html',
  styleUrl: './updatelaboratories.css',
  providers: [MessageService]
})
export class UpdateLaboratoryComponent implements OnInit {
  form: FormGroup;
  loading = false;
  labId: number = 0;

  pets: { label: string; value: number }[] = [];
  statusOptions = [
    { label: 'Activo', value: 'ACTIVE' },
    { label: 'Inactivo', value: 'INACTIVE' }
  ];

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private route: ActivatedRoute,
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
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.labId = parseInt(id);
      this.loadLaboratory();
      this.loadPets();
    }
  }

  loadPets(): void {
    this.petService.getAllPets().subscribe({
      next: (res: PetI[]) => {
        this.pets = res.map(p => ({ label: p.name, value: p.id! }));
      },
      error: (err) => console.error('Error loading pets:', err)
    });
  }

  loadLaboratory(): void {
    this.loading = true;
    this.labService.getLaboratoryById(this.labId).subscribe({
      next: (lab: LaboratoryI) => {
        this.form.patchValue({
          pet_id: lab.pet_id,
          test_name: lab.test_name,
          result: lab.result,
          date: lab.date.toString().substring(0, 10), // para input type="date"
          status: lab.status
        });
        this.loading = false;
      },
      error: (err) => {
        console.error('Error loading laboratory:', err);
        this.messageService.add({ severity: 'error', summary: 'Error', detail: 'No se pudo cargar la prueba de laboratorio' });
        this.loading = false;
      }
    });
  }

  submit(): void {
    if (this.form.valid) {
      this.loading = true;
      this.labService.updateLaboratory(this.labId, this.form.value).subscribe({
        next: () => {
          this.messageService.add({ severity: 'success', summary: 'Éxito', detail: 'Laboratorio actualizado correctamente' });
          setTimeout(() => this.router.navigate(['/laboratories']), 1000);
        },
        error: (err) => {
          console.error('Error updating laboratory:', err);
          this.messageService.add({ severity: 'error', summary: 'Error', detail: 'No se pudo actualizar la prueba de laboratorio' });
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
