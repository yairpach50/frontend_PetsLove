export interface PetI {
  id?: number;
  name: string;
  birth_date: string | Date;
  type: string;
  color: string;
  owner_id: number;
  status?: "ACTIVE" | "INACTIVE";
}
