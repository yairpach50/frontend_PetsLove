export interface VeterinarianI {
  id?: number;
  name: string;
  specialty: string;
  phone: string;
  email: string;
  status?: "ACTIVE" | "INACTIVE";
}