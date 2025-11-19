import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { RouterModule } from '@angular/router';
import { ConfirmationService, MessageService } from 'primeng/api';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { ToastModule } from 'primeng/toast';
import { VaccineI } from '../../../models/vaccine.model';
import { VaccineService } from '../../../services/vaccine.service';

@Component({
  selector: 'app-getall-vaccines',
  standalone: true,
  imports: [CommonModule, TableModule, ButtonModule, RouterModule, ConfirmDialogModule, ToastModule],
  templateUrl: './getallvaccine.html',
  styleUrl: './getallvaccine.css',
  encapsulation: ViewEncapsulation.None,
  providers: [ConfirmationService, MessageService]
})
export class GetAllVaccinesComponent implements OnInit {
  vaccines: VaccineI[] = [];
  loading = false;

  constructor(
    private vaccineService: VaccineService,
    private confirmationService: ConfirmationService,
    private messageService: MessageService
  ) {}

  ngOnInit(): void {
    this.loadVaccines();
  }

  loadVaccines(): void {
    this.loading = true;
    this.vaccineService.getAllVaccines().subscribe({
      next: (res) => {
        this.vaccines = res;
        this.loading = false;
      },
      error: (err) => {
        console.error('Error loading vaccines:', err);
        this.messageService.add({ severity: 'error', summary: 'Error', detail: 'No se pudieron cargar las vacunas' });
        this.loading = false;
      }
    });
  }

  deactivateVaccine(vaccine: VaccineI): void {
    this.confirmationService.confirm({
      message: `¿Está seguro de marcar como inactiva la vacuna "${vaccine.name}"?`,
      header: 'Confirmar desactivación',
      icon: 'pi pi-exclamation-triangle',
      accept: () => {
        this.vaccineService.deactivateVaccine(vaccine.id!).subscribe({
          next: () => {
            this.messageService.add({
              severity: 'warn',
              summary: 'Inactivada',
              detail: 'La vacuna fue marcada como inactiva'
            });
            this.loadVaccines();
          },
          error: (err) => {
            console.error('Error deactivating vaccine:', err);
            this.messageService.add({
              severity: 'error',
              summary: 'Error',
              detail: 'No se pudo desactivar la vacuna'
            });
          }
        });
      }
    });
  }

  deleteVaccine(vaccine: VaccineI): void {
    this.confirmationService.confirm({
      message: `¿Está seguro de eliminar la vacuna "${vaccine.name}"?`,
      accept: () => {
        this.vaccineService.deleteVaccine(vaccine.id!).subscribe({
          next: () => {
            this.messageService.add({ severity: 'success', summary: 'Éxito', detail: 'Vacuna eliminada correctamente' });
            this.loadVaccines();
          },
          error: (err) => {
            console.error('Error deleting vaccine:', err);
            this.messageService.add({ severity: 'error', summary: 'Error', detail: 'No se pudo eliminar la vacuna' });
          }
        });
      }
    });
  }
}
