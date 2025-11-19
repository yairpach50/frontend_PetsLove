export interface AppointmentI {
  id?: number;
  pet_id: number;
  veterinarian_id: number;
  date: Date | string;
  reason: string;
  status: 'programado' | 'completado' | 'cancelado';
  mascota?: { id: number; name: string };
}
