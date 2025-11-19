import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { SelectModule } from 'primeng/select';
import { MessageService } from 'primeng/api';
import { ToastModule } from 'primeng/toast';
import { PetService } from '../../../services/pet.service';
import { OwnerService } from '../../../services/owner.service';
import { OwnerI } from '../../../models/owner.model';

@Component({
  selector: 'app-create-pet',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, ButtonModule, InputTextModule, SelectModule, ToastModule],
  templateUrl: './createpet.html',
  styleUrl: './createpet.css',
  providers: [MessageService]
})
export class CreatePetComponent implements OnInit {
  form: FormGroup;
  loading = false;

  owners: { label: string; value: number }[] = []; // <-- array para dropdown

  statusOptions = [
    { label: 'Activo', value: 'ACTIVE' },
    { label: 'Inactivo', value: 'INACTIVE' }
  ];

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private petService: PetService,
    private ownerService: OwnerService,
    private messageService: MessageService
  ) {
    this.form = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      birth_date: ['', Validators.required],
      type: ['', Validators.required],
      color: ['', Validators.required],
      owner_id: [null, Validators.required],
      status: ['ACTIVE', Validators.required]
    });
  }

  ngOnInit(): void {
    this.loadOwners();
  }

  loadOwners(): void {
  this.ownerService.getAllOwners().subscribe({
    next: (res: OwnerI[]) => { 
      this.owners = res.map((o: OwnerI) => ({ label: o.name, value: o.id! }));
    },
    error: (err) => console.error('Error loading owners', err)
  });
}

  submit(): void {
    if (this.form.valid) {
      this.loading = true;
      this.petService.createPet(this.form.value).subscribe({
        next: () => {
          this.messageService.add({ severity: 'success', summary: 'Éxito', detail: 'Mascota creada correctamente' });
          setTimeout(() => this.router.navigate(['/pets']), 1000);
        },
        error: (err) => {
          console.error('Error creating pet:', err);
          this.messageService.add({ severity: 'error', summary: 'Error', detail: 'No se pudo crear la mascota' });
          this.loading = false;
        }
      });
    } else {
      this.markFormGroupTouched();
      this.messageService.add({ severity: 'warn', summary: 'Advertencia', detail: 'Complete todos los campos requeridos' });
    }
  }

  cancelar(): void {
    this.router.navigate(['/pets']);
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
    }
    return '';
  }
}
