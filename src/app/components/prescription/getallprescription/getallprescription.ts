import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { PrescriptionService } from '../../../services/prescription.service';
import { PrescriptionI } from '../../../models/prescription.model';
import { RouterModule } from '@angular/router';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { ToastModule } from 'primeng/toast';
import { ConfirmationService, MessageService } from 'primeng/api';

@Component({
  selector: 'app-getall-prescription',
  standalone: true,
  imports: [
    CommonModule,
    TableModule,
    ButtonModule,
    ConfirmDialogModule,
    ToastModule,
    RouterModule
  ],
  templateUrl: './getallprescription.html',
  styleUrls: ['./getallprescription.css'],
  providers: [ConfirmationService, MessageService]
})
export class GetAllPrescriptionComponent implements OnInit {
  prescriptions: PrescriptionI[] = [];
  loading = false;

  constructor(
    private prescriptionService: PrescriptionService,
    private router: Router,
    private confirmationService: ConfirmationService,
    private messageService: MessageService
  ) {}

  ngOnInit(): void {
    this.loadPrescriptions();
  }

  loadPrescriptions(): void {
    this.loading = true;
    this.prescriptionService.getAllPrescriptions().subscribe({
      next: (data) => { 
        this.prescriptions = data;
        this.loading = false;
      },
      error: (err) => {
        console.error('Error loading prescriptions', err);
        this.messageService.add({ severity: 'error', summary: 'Error', detail: 'No se pudieron cargar las recetas' });
        this.loading = false;
      }
    });
  }

  deletePrescription(p: PrescriptionI): void {
    this.confirmationService.confirm({
      message: `¿Seguro que deseas eliminar la prescripción "${p.name}"?`,
      header: 'Confirmar Eliminación',
      icon: 'pi pi-exclamation-triangle',
      accept: () => {
        this.prescriptionService.deletePrescription(p.id!).subscribe({
          next: () => {
            this.messageService.add({ severity: 'success', summary: 'Eliminado', detail: 'Prescripción eliminada' });
            this.loadPrescriptions();
          },
          error: () => this.messageService.add({ severity: 'error', summary: 'Error', detail: 'No se pudo eliminar' })
        });
      }
    });
  }
}
