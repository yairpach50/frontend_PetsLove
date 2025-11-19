export interface PaymentI {
  id?: number;
  appointment_id: number;
  amount: number;
  method: "efectivo" | "tarjeta" | "transferencia";
  date: Date;
  status?: "pagado" | "pendiente" | "cancelado";
  cita?: {
    id: number;
    date: string;
    reason: string;
  };
}