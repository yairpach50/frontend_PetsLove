import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { RouterModule } from '@angular/router';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { ConfirmationService, MessageService } from 'primeng/api';
import { ToastModule } from 'primeng/toast';
import { PetService } from '../../../services/pet.service';
import { PetI } from '../../../models/pet.model';

@Component({
  selector: 'app-getall-pets',
  standalone: true,
  imports: [CommonModule, TableModule, ButtonModule, RouterModule, ConfirmDialogModule, ToastModule],
  templateUrl: './getallpet.html',
  styleUrl: './getallpet.css',
  encapsulation: ViewEncapsulation.None,
  providers: [ConfirmationService, MessageService]
})
export class PetListComponent implements OnInit {
  pets: PetI[] = [];
  loading = false;

  constructor(
    private petService: PetService,
    private confirmationService: ConfirmationService,
    private messageService: MessageService
  ) {}

  ngOnInit(): void {
    this.loadPets();
  }

  loadPets(): void {
    this.loading = true;
    this.petService.getAllPets().subscribe({
      next: (pets) => {
        this.pets = pets;
        this.loading = false;
      },
      error: (err) => {
        console.error('Error loading pets:', err);
        this.messageService.add({ severity: 'error', summary: 'Error', detail: 'No se pudieron cargar las mascotas' });
        this.loading = false;
      }
    });
  }

  deactivatePet(pet: PetI): void {
    this.confirmationService.confirm({
      message: `¿Está seguro de desactivar a ${pet.name}?`,
      header: 'Confirmar desactivación',
      icon: 'pi pi-exclamation-triangle',
      accept: () => {
        this.petService.deactivatePet(pet.id!).subscribe({
          next: () => {
            this.messageService.add({
              severity: 'warn',
              summary: 'Inactivada',
              detail: 'La mascota fue marcada como inactiva'
            });
            this.loadPets();
          },
          error: (err) => {
            console.error('Error deactivating pet:', err);
            this.messageService.add({
              severity: 'error',
              summary: 'Error',
              detail: 'No se pudo desactivar la mascota'
            });
          }
        });
      }
    });
  }

  deletePet(pet: PetI): void {
    this.confirmationService.confirm({
      message: `¿Está seguro que desea eliminar a ${pet.name}?`,
      accept: () => {
        this.petService.deletePet(pet.id!).subscribe({
          next: () => {
            this.messageService.add({ severity: 'success', summary: 'Éxito', detail: 'Mascota eliminada' });
            this.loadPets(); // refrescar tabla
          },
          error: (err) => {
            console.error('Error deleting pet:', err);
            this.messageService.add({ severity: 'error', summary: 'Error', detail: 'No se pudo eliminar la mascota' });
          }
        });
      }
    });
  }
}
