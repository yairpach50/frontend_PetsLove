export interface PrescriptionI {
  id?: number;
  name: string;
  notes?: string;
  appointment_id: number;
  cita?: {
    id: number;
    date: string;
    reason: string;
  };
}
