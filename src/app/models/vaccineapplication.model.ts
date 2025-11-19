export interface VaccineApplicationI {
  id?: number;
  pet_id: number;
  vaccine_id: number;
  appointment_id: number;
  date: string;
  dose: string;
  status: 'aplicada' | 'pendiente';

  mascota?: {
    id: number;
    name: string;
  };

  vacuna?: {
    id: number;
    name: string;
  };

  cita?: {
    id: number;
    date: string;
    reason: string;
  };
}
