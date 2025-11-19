import { Routes } from '@angular/router';

import { Login } from './components/auth/login/login';
import { Register } from './components/auth/register/register';

import { AuthGuard } from './guards/authguard';

// OWNER
import { OwnerListComponent } from './components/owners/getallowners/getallowners';
import { CreateOwnerComponent } from './components/owners/createowners/createowners';
import { UpdateOwnerComponent } from './components/owners/updateowners/updateowners';

// PET
import { PetListComponent } from './components/pet/getallpet/getallpet';
import { CreatePetComponent } from './components/pet/createpet/createpet';
import { UpdatePetComponent } from './components/pet/updatepet/updatepet';

// APPOINTMENT
import { AppointmentListComponent } from './components/appointment/getallappointment/getallappointment';
import { CreateAppointmentComponent } from './components/appointment/createappointment/createappointment';
import { UpdateAppointmentComponent } from './components/appointment/updateappointment/updateappointment';

// LABORATORY
import { LaboratoryListComponent } from './components/laboratories/getalllaboratories/getalllaboratories';
import { CreateLaboratoryComponent } from './components/laboratories/createlaboratories/createlaboratories';
import { UpdateLaboratoryComponent } from './components/laboratories/updatelaboratories/updatelaboratories';

// MEDICALHISTORY
import { MedicalHistoryListComponent } from './components/medicalhistory/getallmedicalhistory/getallmedicalhistory';
import { CreateMedicalHistoryComponent } from './components/medicalhistory/createmedicalhistory/createmedicalhistory';
import { UpdateMedicalHistoryComponent } from './components/medicalhistory/updatemedicalhistory/updatemedicalhistory';

// MEDICINE
import { MedicineListComponent } from './components/medicine/getallmedicine/getallmedicine';
import { CreateMedicineComponent } from './components/medicine/createmedicine/createmedicine';
import { UpdateMedicineComponent } from './components/medicine/updatemedicine/updatemedicine';

// PAYMENT
import { GetAllPaymentComponent } from './components/payment/getallpayment/getallpayment';
import { CreatePaymentComponent } from './components/payment/createpayment/createpayment';
import { UpdatePaymentComponent } from './components/payment/updatepayment/updatepayment';

// PRESCRIPTION
import { GetAllPrescriptionComponent } from './components/prescription/getallprescription/getallprescription';
import { CreatePrescriptionComponent } from './components/prescription/createprescription/createprescription';
import { UpdatePrescriptionComponent } from './components/prescription/updateprescription/updateprescription';

// PROCEDURE
import { GetAllProcedureComponent } from './components/procedure/getallprocedure/getallprocedure';
import { CreateProcedureComponent } from './components/procedure/createprocedure/createprocedure';
import { UpdateProcedureComponent } from './components/procedure/updateprocedure/updateprocedure';

// VACCINE
import { GetAllVaccinesComponent } from './components/vaccine/getallvaccine/getallvaccine';
import { CreateVaccineComponent } from './components/vaccine/createvaccine/createvaccine';
import { UpdateVaccineComponent } from './components/vaccine/updatevaccine/updatevaccine';

// VACCINEAPPLICATION
import { GetAllVaccineApplicationComponent } from './components/vaccineapplication/getallvaccineapplication/getallvaccineapplication';
import { CreateVaccineApplicationComponent } from './components/vaccineapplication/createvaccineapplication/createvaccineapplication';
import { UpdateVaccineApplicationComponent } from './components/vaccineapplication/updatevaccineapplication/updatevaccineapplication';

// VETERINARIAN 
import { VeterinarianListComponent } from './components/veterinarian/getallveterinarian/getallveterinarian';
import { CreateVeterinarianComponent } from './components/veterinarian/createveterinarian/createveterinarian';
import { UpdateVeterinarianComponent } from './components/veterinarian/updateveterinarian/updateveterinarian';



export const routes: Routes = [

  { path: '', redirectTo: '/owners', pathMatch: 'full' },

  // 1 OWNER
  { path: 'owners', component: OwnerListComponent, canActivate: [AuthGuard] },
  { path: 'owners/nuevo', component: CreateOwnerComponent, canActivate: [AuthGuard] },
  { path: 'owners/editar/:id', component: UpdateOwnerComponent, canActivate: [AuthGuard] },

  // 2 PET
  { path: 'pets', component: PetListComponent, canActivate: [AuthGuard] },
  { path: 'pets/nuevo', component: CreatePetComponent, canActivate: [AuthGuard] },
  { path: 'pets/editar/:id', component: UpdatePetComponent, canActivate: [AuthGuard] },

  // 3 APPOINTMENT
  { path: 'appointments', component: AppointmentListComponent, canActivate: [AuthGuard] },
  { path: 'appointments/nuevo', component: CreateAppointmentComponent, canActivate: [AuthGuard] },
  { path: 'appointments/editar/:id', component: UpdateAppointmentComponent, canActivate: [AuthGuard] },

  // 4 LABORATORY
  { path: 'laboratories', component: LaboratoryListComponent, canActivate: [AuthGuard] },
  { path: 'laboratories/nuevo', component: CreateLaboratoryComponent, canActivate: [AuthGuard] },
  { path: 'laboratories/editar/:id', component: UpdateLaboratoryComponent, canActivate: [AuthGuard] },

  // 5 MEDICALHISTORY
  { path: 'medicalhistories', component: MedicalHistoryListComponent, canActivate: [AuthGuard] },
  { path: 'medicalhistories/nuevo', component: CreateMedicalHistoryComponent, canActivate: [AuthGuard] },
  { path: 'medicalhistories/editar/:id', component: UpdateMedicalHistoryComponent, canActivate: [AuthGuard] },

  // 6 MEDICINE
  { path: 'medicines', component: MedicineListComponent, canActivate: [AuthGuard] },
  { path: 'medicines/nuevo', component: CreateMedicineComponent, canActivate: [AuthGuard] },
  { path: 'medicines/editar/:id', component: UpdateMedicineComponent, canActivate: [AuthGuard] },

  // 7 PAYMENT
  { path: 'payments', component: GetAllPaymentComponent, canActivate: [AuthGuard] },
  { path: 'payments/nuevo', component: CreatePaymentComponent, canActivate: [AuthGuard] },
  { path: 'payments/editar/:id', component: UpdatePaymentComponent, canActivate: [AuthGuard] },

  // 8 PRESCRIPTION
  { path: 'prescriptions', component: GetAllPrescriptionComponent, canActivate: [AuthGuard] },
  { path: 'prescriptions/nuevo', component: CreatePrescriptionComponent, canActivate: [AuthGuard] },
  { path: 'prescriptions/editar/:id', component: UpdatePrescriptionComponent, canActivate: [AuthGuard] },

  // 9 PROCEDURE
  { path: 'procedures', component: GetAllProcedureComponent, canActivate: [AuthGuard] },
  { path: 'procedures/nuevo', component: CreateProcedureComponent, canActivate: [AuthGuard] },
  { path: 'procedures/editar/:id', component: UpdateProcedureComponent, canActivate: [AuthGuard] },

  // 10 VACCINE
  { path: 'vaccines', component: GetAllVaccinesComponent, canActivate: [AuthGuard] },
  { path: 'vaccines/nuevo', component: CreateVaccineComponent, canActivate: [AuthGuard] },
  { path: 'vaccines/editar/:id', component: UpdateVaccineComponent, canActivate: [AuthGuard] },

  // 11 VACCINEAPPLICATION
  { path: 'vaccineapplications', component: GetAllVaccineApplicationComponent, canActivate: [AuthGuard] },
  { path: 'vaccineapplications/nuevo', component: CreateVaccineApplicationComponent, canActivate: [AuthGuard] },
  { path: 'vaccineapplications/editar/:id', component: UpdateVaccineApplicationComponent, canActivate: [AuthGuard] },

  // 12 VETERINARIAN
  { path: 'veterinarians', component: VeterinarianListComponent, canActivate: [AuthGuard] }, 
  { path: 'veterinarians/nuevo', component: CreateVeterinarianComponent, canActivate: [AuthGuard] },
  { path: 'veterinarians/editar/:id', component: UpdateVeterinarianComponent, canActivate: [AuthGuard] },

  {path: "login", component: Login},
  {path: "register",component: Register},

  {path: "**", redirectTo: "login", pathMatch: "full"}
];

