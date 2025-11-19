import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { SelectModule } from 'primeng/select';
import { MessageService } from 'primeng/api';
import { ToastModule } from 'primeng/toast';

import { MedicalHistoryService } from '../../../services/medical-history.service';
import { PetService } from '../../../services/pet.service';

@Component({
  selector: 'app-update-medical-history',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, ButtonModule, InputTextModule, SelectModule, ToastModule],
  templateUrl: './updatemedicalhistory.html',
  styleUrl: './updatemedicalhistory.css',
  providers: [MessageService]
})
export class UpdateMedicalHistoryComponent implements OnInit {
  form: FormGroup;
  loading = false;
  historyId: number = 0;

  pets: { label: string; value: number }[] = [];

  statusOptions = [
    { label: 'Activo', value: 'ACTIVE' },
    { label: 'Inactivo', value: 'INACTIVE' }
  ];

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private route: ActivatedRoute,
    private historyService: MedicalHistoryService,
    private petService: PetService,
    private messageService: MessageService
  ) {
    this.form = this.fb.group({
      pet_id: [null, Validators.required],
      description: ['', [Validators.required, Validators.minLength(3)]],
      date: ['', Validators.required],
      status: ['ACTIVE', Validators.required]
    });
  }

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.historyId = parseInt(id);
      this.loadHistory();
      this.loadPets();
    }
  }

  loadPets(): void {
    this.petService.getAllPets().subscribe({
      next: (data) => {
        this.pets = data.map(p => ({ label: p.name, value: p.id! }));
      },
      error: (err) => console.error('Error loading pets', err)
    });
  }

  loadHistory(): void {
    this.loading = true;
    this.historyService.getHistoryById(this.historyId).subscribe({
      next: (history) => {
        this.form.patchValue({
          pet_id: history.pet_id,
          description: history.description,
          date: new Date(history.date).toISOString().split('T')[0],
          status: history.status
        });
        this.loading = false;
      },
      error: (err) => {
        console.error('Error loading history:', err);
        this.messageService.add({ severity: 'error', summary: 'Error', detail: 'No se pudo cargar el historial' });
        this.loading = false;
      }
    });
  }

  submit(): void {
    if (this.form.valid) {
      this.loading = true;
      this.historyService.updateHistory(this.historyId, this.form.value).subscribe({
        next: () => {
          this.messageService.add({ severity: 'success', summary: 'Éxito', detail: 'Historial médico actualizado correctamente' });
          setTimeout(() => this.router.navigate(['/medicalhistories']), 1000);
        },
        error: (err) => {
          console.error('Error updating history:', err);
          this.messageService.add({ severity: 'error', summary: 'Error', detail: 'No se pudo actualizar el historial' });
          this.loading = false;
        }
      });
    } else {
      this.markFormGroupTouched();
      this.messageService.add({ severity: 'warn', summary: 'Advertencia', detail: 'Complete todos los campos requeridos' });
    }
  }

  cancelar(): void {
    this.router.navigate(['/medicalhistories']);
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
