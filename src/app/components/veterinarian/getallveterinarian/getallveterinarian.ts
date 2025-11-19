import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { ToastModule } from 'primeng/toast';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { ConfirmationService, MessageService } from 'primeng/api';
import { VeterinarianService } from '../../../services/veterinarian.service';
import { VeterinarianI } from '../../../models/veterinarian.model';

@Component({
  selector: 'app-getall-veterinarians',
  standalone: true,
  imports: [CommonModule, RouterModule, TableModule, ButtonModule, ToastModule, ConfirmDialogModule],
  templateUrl: './getallveterinarian.html',
  styleUrl: './getallveterinarian.css',
  providers: [ConfirmationService, MessageService],
  encapsulation: ViewEncapsulation.None
})
export class VeterinarianListComponent implements OnInit {
  veterinarians: VeterinarianI[] = [];
  loading = false;

  constructor(
    private veterinarianService: VeterinarianService,
    private confirmationService: ConfirmationService,
    private messageService: MessageService
  ) {}

  ngOnInit(): void {
    this.loadVeterinarians();
  }

  loadVeterinarians(): void {
    this.loading = true;
    this.veterinarianService.getAllVeterinarians().subscribe({
      next: (vets) => {
        this.veterinarians = vets;
        this.loading = false;
      },
      error: (err) => {
        console.error('Error loading veterinarians:', err);
        this.messageService.add({ severity: 'error', summary: 'Error', detail: 'No se pudieron cargar los veterinarios' });
        this.loading = false;
      }
    });
  }

  deactivateVeterinarian(id: number): void {
    this.confirmationService.confirm({
      message: '¿Está seguro que desea desactivar este veterinario?',
      header: 'Confirmar desactivación',
      icon: 'pi pi-exclamation-triangle',
      accept: () => {
        this.veterinarianService.deactivateVeterinarian(id).subscribe({
          next: () => {
            this.messageService.add({
              severity: 'warn',
              summary: 'Inactivado',
              detail: 'El veterinario fue marcado como inactivo'
            });
            this.loadVeterinarians();
          },
          error: (err) => {
            console.error('Error deactivating veterinarian:', err);
            this.messageService.add({
              severity: 'error',
              summary: 'Error',
              detail: 'No se pudo desactivar el veterinario'
            });
          }
        });
      }
    });
  }

  deleteVeterinarian(id: number): void {
    this.confirmationService.confirm({
      message: '¿Está seguro que desea eliminar este veterinario?',
      accept: () => {
        this.veterinarianService.deleteVeterinarian(id).subscribe({
          next: () => {
            this.messageService.add({ severity: 'success', summary: 'Éxito', detail: 'Veterinario eliminado correctamente' });
            this.loadVeterinarians();
          },
          error: (err) => {
            console.error('Error deleting veterinarian:', err);
            this.messageService.add({ severity: 'error', summary: 'Error', detail: 'No se pudo eliminar el veterinario' });
          }
        });
      }
    });
  }
}
