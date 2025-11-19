import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { RouterModule } from '@angular/router';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { ConfirmationService, MessageService } from 'primeng/api';
import { ToastModule } from 'primeng/toast';
import { OwnerService } from '../../../services/owner.service';
import { OwnerI } from '../../../models/owner.model';

@Component({
  selector: 'app-owner-list',
  standalone: true,
  imports: [CommonModule, TableModule, ButtonModule, RouterModule, ConfirmDialogModule, ToastModule],
  templateUrl: './getallowners.html',
  styleUrl: './getallowners.css',
  encapsulation: ViewEncapsulation.None,
  providers: [ConfirmationService, MessageService]
})
export class OwnerListComponent implements OnInit {
  owners: OwnerI[] = [];
  loading = false;

  constructor(
    private ownerService: OwnerService,
    private confirmationService: ConfirmationService,
    private messageService: MessageService
  ) {}

  ngOnInit(): void {
    this.loadOwners();
  }

  loadOwners(): void {
    this.loading = true;
    this.ownerService.getAllOwners().subscribe({
      next: (res: OwnerI[]) => {
        this.owners = res;
        this.loading = false;
      },
      error: (err) => {
        console.error('Error loading owners:', err);
        this.messageService.add({ severity: 'error', summary: 'Error', detail: 'No se pudieron cargar los propietarios' });
        this.loading = false;
      }
    });
  }

  deactivateOwner(id: number): void {
    this.confirmationService.confirm({
      message: '¿Está seguro de desactivar este propietario?',
      header: 'Confirmar desactivación',
      icon: 'pi pi-exclamation-triangle',
      accept: () => {
        this.ownerService.deactivateOwner(id).subscribe({
          next: () => {
            this.messageService.add({
              severity: 'warn',
              summary: 'Inactivado',
              detail: 'El propietario fue marcado como inactivo'
            });
            this.loadOwners();
          },
          error: (err) => {
            console.error('Error deactivating owner:', err);
            this.messageService.add({
              severity: 'error',
              summary: 'Error',
              detail: 'No se pudo desactivar el propietario'
            });
          }
        });
      }
    });
  }

  deleteOwner(ownerId: number): void {
    this.confirmationService.confirm({
      message: '¿Está seguro de eliminar este propietario?',
      accept: () => {
        this.ownerService.deleteOwner(ownerId).subscribe({
          next: () => {
            this.messageService.add({ severity: 'success', summary: 'Éxito', detail: 'Propietario eliminado correctamente' });
            this.loadOwners();
          },
          error: (err) => {
            console.error('Error deleting owner:', err);
            this.messageService.add({ severity: 'error', summary: 'Error', detail: 'No se pudo eliminar el propietario' });
          }
        });
      }
    });
  }
}
