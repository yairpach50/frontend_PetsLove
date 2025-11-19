export interface LaboratoryI {
  id?: number;
  pet_id: number;
  test_name: string;
  result: string;
  date: Date | string;
  status?: "ACTIVE" | "INACTIVE";
  mascota?: { id: number; name: string }; // para mostrar nombre de la mascota
}