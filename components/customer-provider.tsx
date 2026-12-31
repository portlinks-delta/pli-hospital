"use client";

import { createContext, useContext } from "react";
import { useData } from "@/components/data-provider";
import { EmptyState } from "@/components/empty-state";
import { PatientSelect } from "@/components/patient-select";
import type { Hospital, Patient } from "@/lib/types";

type CustomerContextType = {
  patient: Patient;
  hospital: Hospital;
};

const CustomerContext = createContext<CustomerContextType | null>(null);

// Finds the selected patient and shares it with all customer pages
export function CustomerProvider({ children }: { children: React.ReactNode }) {
  const { data, customerId } = useData();

  const patient = data.patients.find((p) => p.id === customerId);
  const hospital = data.hospitals.find((h) => h.id === patient?.hospitalId);

  if (!patient || !hospital) {
    return (
      <EmptyState
        title="Who is visiting?"
        description="Select a customer to see their prescriptions, reports and appointments."
      >
        <div className="w-72 max-w-full">
          <PatientSelect />
        </div>
      </EmptyState>
    );
  }

  // The key resets the pages when another customer is selected
  return (
    <CustomerContext.Provider key={patient.id} value={{ patient, hospital }}>
      {children}
    </CustomerContext.Provider>
  );
}

// Returns the current patient with only their own records
export function useCustomer() {
  const context = useContext(CustomerContext);
  const { data } = useData();
  if (!context) {
    throw new Error("useCustomer must be used inside CustomerProvider");
  }

  const { patient, hospital } = context;

  return {
    patient,
    hospital,
    prescriptions: data.prescriptions.filter((p) => p.patientId === patient.id),
    reports: data.reports.filter((r) => r.patientId === patient.id),
    appointments: data.appointments.filter((a) => a.patientId === patient.id),
    doctors: data.doctors.filter((d) => d.hospitalId === hospital.id),
    services: data.services.filter(
      (s) => s.hospitalId === hospital.id && s.active
    ),
    // All appointments of the hospital, only used to find free times
    hospitalAppointments: data.appointments.filter(
      (a) => a.hospitalId === hospital.id
    ),
  };
}
