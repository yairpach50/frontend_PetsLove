import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { RouterModule } from '@angular/router';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { ConfirmationService, MessageService } from 'primeng/api';
import { ToastModule } from 'primeng/toast';
import { PaymentI } from '../../../models/payment.model';
import { PaymentService } from '../../../services/payment.service';

@Component({
  selector: 'app-getall-payment',
  standalone: true,
  imports: [CommonModule, TableModule, ButtonModule, RouterModule, ConfirmDialogModule, ToastModule],
  templateUrl: './getallpayment.html',
  styleUrl: './getallpayment.css',
  encapsulation: ViewEncapsulation.None,
  providers: [ConfirmationService, MessageService]
})
export class GetAllPaymentComponent implements OnInit {
  payments: PaymentI[] = [];
  loading = false;

  constructor(
    private paymentService: PaymentService,
    private confirmationService: ConfirmationService,
    private messageService: MessageService
  ) {}

  ngOnInit(): void {
    this.loadPayments();
  }

  loadPayments(): void {
    this.loading = true;
    this.paymentService.getAllPayments().subscribe({
      next: (res) => {
        this.payments = res;
        this.loading = false;
      },
      error: (err) => {
        console.error('Error loading payments:', err);
        this.messageService.add({ severity: 'error', summary: 'Error', detail: 'No se pudieron cargar los pagos' });
        this.loading = false;
      }
    });
  }

  applyPayment(payment: PaymentI): void {
    this.confirmationService.confirm({
      message: `¿Aplicar pago con ID ${payment.id}?`,
      header: 'Confirmar aplicación de pago',
      icon: 'pi pi-check-circle',
      accept: () => {
        if (payment.id) {
          this.paymentService.applyPayment(payment.id).subscribe({
            next: () => {
              this.messageService.add({
                severity: 'success',
                summary: 'Pago aplicado',
                detail: 'El pago ha sido marcado como pagado'
              });
              this.loadPayments();
            },
            error: (err) => {
              console.error('Error applying payment:', err);
              this.messageService.add({
                severity: 'error',
                summary: 'Error',
                detail: 'No se pudo aplicar el pago'
              });
            }
          });
        }
      }
    });
  }

  cancelPayment(payment: PaymentI): void {
    this.confirmationService.confirm({
      message: `¿Está seguro de cancelar el pago con ID ${payment.id}?`,
      header: 'Confirmar cancelación',
      icon: 'pi pi-exclamation-triangle',
      accept: () => {
        if (payment.id) {
          this.paymentService.cancelPayment(payment.id).subscribe({
            next: () => {
              this.messageService.add({
                severity: 'warn',
                summary: 'Cancelado',
                detail: 'El pago fue cancelado correctamente'
              });
              this.loadPayments();
            },
            error: (err) => {
              console.error('Error canceling payment:', err);
              this.messageService.add({
                severity: 'error',
                summary: 'Error',
                detail: 'No se pudo cancelar el pago'
              });
            }
          });
        }
      }
    });
  }

  deletePayment(payment: PaymentI): void {
    this.confirmationService.confirm({
      message: `¿Está seguro de eliminar el pago con ID ${payment.id}?`,
      accept: () => {
        if (payment.id) {
          this.paymentService.deletePayment(payment.id).subscribe({
            next: () => {
              this.messageService.add({ severity: 'success', summary: 'Éxito', detail: 'Pago eliminado' });
              this.loadPayments();
            },
            error: (err) => {
              console.error('Error deleting payment:', err);
              this.messageService.add({ severity: 'error', summary: 'Error', detail: 'No se pudo eliminar el pago' });
            }
          });
        }
      }
    });
  }
}
