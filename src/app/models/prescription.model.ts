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
  medicamentos?: {
    id: number;
    name: string;
    description?: string;
    PrescriptionMedicine: {
      dosage?: string;
      duration?: string;
      instructions?: string;
    };
  }[];
}
