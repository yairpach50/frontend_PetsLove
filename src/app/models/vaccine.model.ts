export interface VaccineI { 
    id?: number; 
    name: string; 
    description: string; 
    manufacturer: string; 
    status?: "ACTIVE" | "INACTIVE"; 
}