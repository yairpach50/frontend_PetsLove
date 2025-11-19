import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import { TableModule } from 'primeng/table';
import { CommonModule } from '@angular/common';
import { ButtonModule } from 'primeng/button';
import { RouterModule } from '@angular/router';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { ConfirmationService, MessageService } from 'primeng/api';
import { ToastModule } from 'primeng/toast';
import { AppointmentI } from '../../../models/appointment.model';
import { AppointmentService } from '../../../services/appointment.service';

@Component({
  selector: 'app-getall',
  standalone: true,
  imports: [TableModule, CommonModule, ButtonModule, RouterModule, ConfirmDialogModule, ToastModule],
  templateUrl: './getallappointment.html',
  styleUrl: './getallappointment.css',
  encapsulation: ViewEncapsulation.None,
  providers: [ConfirmationService, MessageService]
})
export class AppointmentListComponent implements OnInit {
  appointments: AppointmentI[] = [];
  loading: boolean = false;

  constructor(
    private appointmentService: AppointmentService,
    private confirmationService: ConfirmationService,
    private messageService: MessageService
  ) {}

  ngOnInit(): void {
    this.loadAppointments();
  }

  loadAppointments(): void {
    this.loading = true;
    this.appointmentService.getAllAppointment().subscribe({
      next: (appointments) => {
        this.appointments = appointments;
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading appointments:', error);
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'Error al cargar las citas'
        });
        this.loading = false;
      }
    });
  }

  completeAppointment(id: number): void {
    this.confirmationService.confirm({
      message: '¿Marcar esta cita como completada?',
      header: 'Confirmar completado',
      icon: 'pi pi-check',
      accept: () => {
        this.appointmentService.completeAppointment(id).subscribe({
          next: () => {
            this.messageService.add({
              severity: 'success',
              summary: 'Completada',
              detail: 'La cita fue marcada como completada'
            });
            this.loadAppointments();
          },
          error: () => {
            this.messageService.add({
              severity: 'error',
              summary: 'Error',
              detail: 'No se pudo completar la cita'
            });
          }
        });
      }
    });
  }

  cancelAppointment(id: number): void {
  this.confirmationService.confirm({
    message: '¿Seguro que deseas cancelar esta cita?',
    header: 'Confirmar cancelación',
    icon: 'pi pi-exclamation-triangle',
    accept: () => {
      this.appointmentService.cancelAppointment(id).subscribe({
        next: () => {
          this.messageService.add({
            severity: 'warn',
            summary: 'Cancelada',
            detail: 'La cita fue cancelada correctamente'
          });
          this.loadAppointments();
        },
        error: () => {
          this.messageService.add({
            severity: 'error',
            summary: 'Error',
            detail: 'No se pudo cancelar la cita'
          });
        }
      });
    }
  });
}

  deleteAppointment(id: number): void {
    this.confirmationService.confirm({
      message: '¿Seguro que deseas eliminar esta cita?',
      header: 'Confirmar eliminación',
      icon: 'pi pi-exclamation-triangle',
      accept: () => {
        this.appointmentService.deleteAppointment(id).subscribe({
          next: () => {
            this.messageService.add({
              severity: 'success',
              summary: 'Eliminada',
              detail: 'La cita fue eliminada correctamente'
            });
            this.loadAppointments(); // refresca la tabla
          },
          error: () => {
            this.messageService.add({
              severity: 'error',
              summary: 'Error',
              detail: 'No se pudo eliminar la cita'
            });
          }
        });
      }
    });
  }
}