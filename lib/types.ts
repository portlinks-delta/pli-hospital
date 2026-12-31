export type Timing = {
  day: string;
  isOpen: boolean;
  from: string;
  to: string;
};

export type Organization = {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
};

export type Pharmacy = {
  name: string;
  licenceNo: string;
  phone: string;
};

export type Hospital = {
  id: string;
  organizationId: string;
  name: string;
  phone: string;
  address: string;
  city: string;
  hasPharmacy: boolean;
  pharmacy: Pharmacy;
  timings: Timing[];
  photo?: string;
};

export type Doctor = {
  id: string;
  hospitalId: string;
  name: string;
  specialization: string;
  qualification: string;
  phone: string;
  email: string;
  fee: number;
  timings: Timing[];
  photo?: string;
};

export type Patient = {
  id: string;
  hospitalId: string;
  name: string;
  age: number;
  gender: string;
  phone: string;
  bloodGroup: string;
  address: string;
};

export type Service = {
  id: string;
  hospitalId: string;
  name: string;
  category: string;
  price: number;
  active: boolean;
};

export type Medicine = {
  id: string;
  hospitalId: string;
  name: string;
  type: string;
  strength: string;
  manufacturer: string;
  price: number;
  stock: number;
  expiryDate: string;
};

export type PrescriptionItem = {
  medicineName: string;
  dosage: string;
  frequency: string;
  days: string;
  instructions: string;
};

export type Prescription = {
  id: string;
  hospitalId: string;
  patientId: string;
  doctorId: string;
  date: string;
  diagnosis: string;
  notes: string;
  items: PrescriptionItem[];
};

export type AppointmentStatus =
  | "Pending"
  | "Accepted"
  | "Rejected"
  | "Cancelled";

export type Appointment = {
  id: string;
  hospitalId: string;
  patientId: string;
  doctorId: string;
  date: string;
  time: string;
  reason: string;
  status: AppointmentStatus;
};

// The file itself is saved separately, see lib/files.ts
export type Report = {
  id: string;
  hospitalId: string;
  patientId: string;
  title: string;
  date: string;
  fileName: string;
  fileType: string;
};

// Everything we save in localStorage
export type AppData = {
  organizations: Organization[];
  hospitals: Hospital[];
  doctors: Doctor[];
  patients: Patient[];
  services: Service[];
  medicines: Medicine[];
  prescriptions: Prescription[];
  appointments: Appointment[];
  reports: Report[];
};
