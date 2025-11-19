import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { RouterModule } from '@angular/router';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { ToastModule } from 'primeng/toast';
import { ConfirmationService, MessageService } from 'primeng/api';
import { LaboratoryService } from '../../../services/laboratory.service';
import { LaboratoryI } from '../../../models/laboratory.model';

@Component({
  selector: 'app-laboratory-list',
  standalone: true,
  imports: [CommonModule, TableModule, ButtonModule, RouterModule, ConfirmDialogModule, ToastModule],
  templateUrl: './getalllaboratories.html',
  styleUrl: './getalllaboratories.css',
  encapsulation: ViewEncapsulation.None,
  providers: [ConfirmationService, MessageService]
})
export class LaboratoryListComponent implements OnInit {
  laboratories: LaboratoryI[] = [];
  loading = false;

  constructor(
    private labService: LaboratoryService,
    private confirmationService: ConfirmationService,
    private messageService: MessageService
  ) {}

  ngOnInit(): void {
    this.loadLaboratories();
  }

  loadLaboratories(): void {
    this.loading = true;
    this.labService.getAllLaboratories().subscribe({
      next: (labs) => {
        this.laboratories = labs;
        this.loading = false;
      },
      error: (err) => {
        console.error('Error loading laboratories:', err);
        this.messageService.add({ severity: 'error', summary: 'Error', detail: 'Error al cargar los laboratorios' });
        this.loading = false;
      }
    });
  }

  deactivateLaboratory(id: number): void {
  this.confirmationService.confirm({
    message: '¿Está seguro de marcar este laboratorio como inactivo?',
    header: 'Confirmar desactivación',
    icon: 'pi pi-exclamation-triangle',
    accept: () => {
      this.labService.deactivateLaboratory(id).subscribe({
        next: () => {
          this.messageService.add({
            severity: 'warn',
            summary: 'Inactivado',
            detail: 'El laboratorio fue marcado como inactivo'
          });
          this.loadLaboratories();
        },
        error: (err) => {
          console.error('Error deactivating laboratory:', err);
          this.messageService.add({
            severity: 'error',
            summary: 'Error',
            detail: 'No se pudo desactivar el laboratorio'
          });
        }
      });
    }
  });
}

  deleteLaboratory(id: number): void {
    this.confirmationService.confirm({
      message: '¿Está seguro de eliminar este laboratorio?',
      accept: () => {
        this.labService.deleteLaboratory(id).subscribe({
          next: () => {
            this.messageService.add({ severity: 'success', summary: 'Eliminado', detail: 'Laboratorio eliminado correctamente' });
            this.loadLaboratories();
          },
          error: (err) => {
            console.error('Error deleting laboratory:', err);
            this.messageService.add({ severity: 'error', summary: 'Error', detail: 'No se pudo eliminar el laboratorio' });
          }
        });
      }
    });
  }
}
