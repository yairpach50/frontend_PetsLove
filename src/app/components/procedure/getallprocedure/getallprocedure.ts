import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { RouterModule } from '@angular/router';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { ConfirmationService, MessageService } from 'primeng/api';
import { ToastModule } from 'primeng/toast';
import { ProcedureI } from '../../../models/procedure.model';
import { ProcedureService } from '../../../services/procedure.service';

@Component({
  selector: 'app-getall-procedure',
  standalone: true,
  imports: [CommonModule, TableModule, ButtonModule, RouterModule, ConfirmDialogModule, ToastModule],
  templateUrl: './getallprocedure.html',
  styleUrl: './getallprocedure.css',
  encapsulation: ViewEncapsulation.None,
  providers: [ConfirmationService, MessageService]
})
export class GetAllProcedureComponent implements OnInit {
  procedures: ProcedureI[] = [];
  loading = false;

  constructor(
    private procedureService: ProcedureService,
    private confirmationService: ConfirmationService,
    private messageService: MessageService
  ) {}

  ngOnInit(): void {
    this.loadProcedures();
  }

  loadProcedures(): void {
    this.loading = true;
    this.procedureService.getAllProcedures().subscribe({
      next: (res) => {
        this.procedures = res;
        this.loading = false;
      },
      error: (err) => {
        console.error('Error loading procedures:', err);
        this.messageService.add({ severity: 'error', summary: 'Error', detail: 'No se pudieron cargar los procedimientos' });
        this.loading = false;
      }
    });
  }

  deactivateProcedure(procedure: ProcedureI): void {
    this.confirmationService.confirm({
      message: `¿Está seguro de marcar como inactivo el procedimiento "${procedure.name}"?`,
      header: 'Confirmar desactivación',
      icon: 'pi pi-exclamation-triangle',
      accept: () => {
        if (procedure.id) {
          this.procedureService.deactivateProcedure(procedure.id).subscribe({
            next: () => {
              this.messageService.add({
                severity: 'warn',
                summary: 'Procedimiento inactivado',
                detail: 'El procedimiento fue marcado como inactivo correctamente'
              });
              this.loadProcedures();
            },
            error: (err) => {
              console.error('Error deactivating procedure:', err);
              this.messageService.add({
                severity: 'error',
                summary: 'Error',
                detail: 'No se pudo desactivar el procedimiento'
              });
            }
          });
        }
      }
    });
  }

  deleteProcedure(procedure: ProcedureI): void {
    this.confirmationService.confirm({
      message: `¿Está seguro de eliminar el procedimiento con ID ${procedure.id}?`,
      accept: () => {
        if (procedure.id) {
          this.procedureService.deleteProcedure(procedure.id).subscribe({
            next: () => {
              this.messageService.add({ severity: 'success', summary: 'Éxito', detail: 'Procedimiento eliminado' });
              this.loadProcedures();
            },
            error: (err) => {
              console.error('Error deleting procedure:', err);
              this.messageService.add({ severity: 'error', summary: 'Error', detail: 'No se pudo eliminar el procedimiento' });
            }
          });
        }
      }
    });
  }
}
