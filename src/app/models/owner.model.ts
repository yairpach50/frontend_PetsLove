export interface OwnerI {
  id?: number;
  name: string;
  phone: string;
  email: string;
  status?: "ACTIVE" | "INACTIVE";
}