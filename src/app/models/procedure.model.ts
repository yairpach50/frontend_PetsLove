export interface ProcedureI {
  id?: number;
  pet_id: number;
  appointment_id: number;
  name: string;
  description: string;
  date: Date;
  status?: 'ACTIVE' | 'INACTIVE';
  mascota?: {
    id: number;
    name: string;
  };
  cita?: {
    id: number;
    date: Date;
    reason: string;
  };
}
