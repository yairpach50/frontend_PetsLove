import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { RouterModule } from '@angular/router';
import { ToastModule } from 'primeng/toast';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { ConfirmationService, MessageService } from 'primeng/api';

import { MedicineService } from '../../../services/medicine.service';
import { MedicineI } from '../../../models/medicine.model';

@Component({
  selector: 'app-medicine-list',
  standalone: true,
  imports: [CommonModule, TableModule, ButtonModule, RouterModule, ToastModule, ConfirmDialogModule],
  templateUrl: './getallmedicine.html',
  styleUrl: './getallmedicine.css',
  encapsulation: ViewEncapsulation.None,
  providers: [ConfirmationService, MessageService]
})
export class MedicineListComponent implements OnInit {
  medicines: MedicineI[] = [];
  loading = false;

  constructor(
    private medicineService: MedicineService,
    private confirmationService: ConfirmationService,
    private messageService: MessageService
  ) {}

  ngOnInit(): void {
    this.loadMedicines();
  }

  loadMedicines(): void {
    this.loading = true;
    this.medicineService.getAllMedicines().subscribe({
      next: (res) => {
        this.medicines = res;
        this.loading = false;
      },
      error: (err) => {
        console.error('Error loading medicines:', err);
        this.messageService.add({ severity: 'error', summary: 'Error', detail: 'No se pudieron cargar los medicamentos' });
        this.loading = false;
      }
    });
  }

  deactivateMedicine(id: number): void {
    this.confirmationService.confirm({
      message: '¿Está seguro de marcar este medicamento como inactivo?',
      header: 'Confirmar desactivación',
      icon: 'pi pi-exclamation-triangle',
      accept: () => {
        this.medicineService.deactivateMedicine(id).subscribe({
          next: () => {
            this.messageService.add({
              severity: 'warn',
              summary: 'Inactivado',
              detail: 'El medicamento fue marcado como inactivo'
            });
            this.loadMedicines();
          },
          error: (err) => {
            console.error('Error deactivating medicine:', err);
            this.messageService.add({
              severity: 'error',
              summary: 'Error',
              detail: 'No se pudo desactivar el medicamento'
            });
          }
        });
      }
    });
  }

  deleteMedicine(id: number): void {
    this.confirmationService.confirm({
      message: '¿Está seguro de eliminar este medicamento?',
      accept: () => {
        this.medicineService.deleteMedicine(id).subscribe({
          next: () => {
            this.messageService.add({ severity: 'success', summary: 'Éxito', detail: 'Medicamento eliminado' });
            this.loadMedicines();
          },
          error: (err) => {
            console.error('Error deleting medicine:', err);
            this.messageService.add({ severity: 'error', summary: 'Error', detail: 'No se pudo eliminar el medicamento' });
          }
        });
      }
    });
  }
}
