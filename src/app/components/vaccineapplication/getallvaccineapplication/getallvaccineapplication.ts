import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { ToastModule } from 'primeng/toast';
import { MessageService, ConfirmationService } from 'primeng/api';
import { ConfirmDialogModule } from 'primeng/confirmdialog';

import { VaccineApplicationService } from '../../../services/vaccineapplication.service';
import { VaccineApplicationI } from '../../../models/vaccineapplication.model';

@Component({
  selector: 'app-getall-vaccine-application',
  standalone: true,
  imports: [CommonModule, TableModule, ButtonModule, ToastModule, ConfirmDialogModule],
  templateUrl: './getallvaccineapplication.html',
  styleUrl: './getallvaccineapplication.css',
  encapsulation: ViewEncapsulation.None,
  providers: [ConfirmationService, MessageService]
})
export class GetAllVaccineApplicationComponent implements OnInit {

  applications: VaccineApplicationI[] = [];
  loading = false;

  constructor(
    private vaccineApplicationService: VaccineApplicationService,
    private confirmationService: ConfirmationService,
    private messageService: MessageService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadApplications();
  }

  loadApplications(): void {
    this.loading = true;
    this.vaccineApplicationService.getAllApplications().subscribe({
      next: res => {
        this.applications = res.applications;
        this.loading = false;
      },
      error: () => {
        this.loading = false;
        this.messageService.add({ severity: 'error', summary: 'Error', detail: 'No se pudieron cargar los registros' });
      }
    });
  }

  markAsApplied(app: VaccineApplicationI): void {
    this.confirmationService.confirm({
      message: `¿Confirmas que la vacuna para "${app.mascota?.name}" ha sido aplicada?`,
      header: 'Confirmar aplicación',
      icon: 'pi pi-check-circle',
      accept: () => {
        this.vaccineApplicationService.markAsApplied(app.id!).subscribe({
          next: () => {
            this.messageService.add({
              severity: 'success',
              summary: 'Aplicada',
              detail: 'La vacuna fue marcada como aplicada'
            });
            this.loadApplications();
          },
          error: () => {
            this.messageService.add({
              severity: 'error',
              summary: 'Error',
              detail: 'No se pudo marcar como aplicada'
            });
          }
        });
      }
    });
  }

  deleteApplication(app: VaccineApplicationI): void {
    this.confirmationService.confirm({
      message: `¿Está seguro de eliminar esta aplicación de vacuna para "${app.mascota?.name}"?`,
      accept: () => {
        this.vaccineApplicationService.deleteApplication(app.id!).subscribe({
          next: () => {
            this.messageService.add({ severity: 'success', summary: 'Éxito', detail: 'Aplicación eliminada correctamente' });
            this.loadApplications();
          },
          error: () => {
            this.messageService.add({ severity: 'error', summary: 'Error', detail: 'No se pudo eliminar la aplicación' });
          }
        });
      }
    });
  }

  edit(id: number): void {
    this.router.navigate(['/vaccineapplications/editar', id]);
  }

  goCreate(): void {
    this.router.navigate(['/vaccineapplications/nuevo']);
  }
}
