export interface MedicineI {
  id?: number;
  name: string;
  description: string;
  stock: number;
  price: number;
  status?: "ACTIVE" | "INACTIVE";
}