export interface MedicalHistoryI {
  id?: number;
  pet_id: number;
  description: string;
  date: Date;
  status?: "ACTIVE" | "INACTIVE";
}