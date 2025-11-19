import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { RouterModule } from '@angular/router';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { ToastModule } from 'primeng/toast';
import { ConfirmationService, MessageService } from 'primeng/api';
import { MedicalHistoryService } from '../../../services/medical-history.service';
import { MedicalHistoryI } from '../../../models/medical-history.model';

@Component({
  selector: 'app-medical-history-list',
  standalone: true,
  imports: [CommonModule, TableModule, ButtonModule, RouterModule, ConfirmDialogModule, ToastModule],
  templateUrl: './getallmedicalhistory.html',
  styleUrl: './getallmedicalhistory.css',
  providers: [ConfirmationService, MessageService],
  encapsulation: ViewEncapsulation.None
})
export class MedicalHistoryListComponent implements OnInit {
  histories: MedicalHistoryI[] = [];
  loading: boolean = false;

  constructor(
    private historyService: MedicalHistoryService,
    private confirmationService: ConfirmationService,
    private messageService: MessageService
  ) {}

  ngOnInit(): void {
    this.loadHistories();
  }

  loadHistories(): void {
    this.loading = true;
    this.historyService.getAllHistories().subscribe({
      next: (data) => {
        this.histories = data;
        this.loading = false;
      },
      error: (err) => {
        console.error('Error loading medical histories:', err);
        this.messageService.add({ severity: 'error', summary: 'Error', detail: 'Error al cargar los historiales médicos' });
        this.loading = false;
      }
    });
  }

  deactivateHistory(id: number): void {
  this.confirmationService.confirm({
    message: '¿Está seguro de marcar este historial médico como inactivo?',
    header: 'Confirmar desactivación',
    icon: 'pi pi-exclamation-triangle',
    accept: () => {
      this.historyService.deactivateHistory(id).subscribe({
        next: () => {
          this.messageService.add({
            severity: 'warn',
            summary: 'Inactivado',
            detail: 'El historial médico fue marcado como inactivo'
          });
          this.loadHistories();
        },
        error: (err) => {
          console.error('Error deactivating history:', err);
          this.messageService.add({
            severity: 'error',
            summary: 'Error',
            detail: 'No se pudo desactivar el historial médico'
          });
        }
      });
    }
  });
}

  deleteHistory(id: number): void {
    this.confirmationService.confirm({
      message: '¿Está seguro de eliminar este historial médico?',
      accept: () => {
        this.historyService.deleteHistory(id).subscribe({
          next: () => {
            this.messageService.add({ severity: 'success', summary: 'Éxito', detail: 'Historial médico eliminado' });
            this.loadHistories();
          },
          error: (err) => {
            console.error('Error deleting history:', err);
            this.messageService.add({ severity: 'error', summary: 'Error', detail: 'No se pudo eliminar el historial médico' });
          }
        });
      }
    });
  }
}
