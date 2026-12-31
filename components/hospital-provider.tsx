"use client";

import { createContext, useContext } from "react";
import { useParams } from "next/navigation";
import { useData } from "@/components/data-provider";
import { NotFoundMessage } from "@/components/not-found-message";
import type { Hospital, Organization } from "@/lib/types";

type HospitalContextType = {
  organization: Organization;
  hospital: Hospital;
  baseUrl: string;
};

const HospitalContext = createContext<HospitalContextType | null>(null);

// Finds the hospital from the URL and shares it with all hospital pages
export function HospitalProvider({ children }: { children: React.ReactNode }) {
  const { orgId, hospitalId } = useParams<{
    orgId: string;
    hospitalId: string;
  }>();
  const { data } = useData();

  const organization = data.organizations.find((o) => o.id === orgId);
  const hospital = data.hospitals.find(
    (h) => h.id === hospitalId && h.organizationId === orgId
  );

  if (!organization || !hospital) {
    return <NotFoundMessage name="Hospital" backUrl="/organizations" />;
  }

  const baseUrl = `/organizations/${orgId}/hospitals/${hospitalId}`;

  return (
    <HospitalContext.Provider value={{ organization, hospital, baseUrl }}>
      {children}
    </HospitalContext.Provider>
  );
}

// Returns the current hospital with only its own records
export function useHospital() {
  const context = useContext(HospitalContext);
  const { data } = useData();
  if (!context) {
    throw new Error("useHospital must be used inside HospitalProvider");
  }

  const hospitalId = context.hospital.id;

  return {
    ...context,
    doctors: data.doctors.filter((d) => d.hospitalId === hospitalId),
    patients: data.patients.filter((p) => p.hospitalId === hospitalId),
    services: data.services.filter((s) => s.hospitalId === hospitalId),
    medicines: data.medicines.filter((m) => m.hospitalId === hospitalId),
    prescriptions: data.prescriptions.filter(
      (p) => p.hospitalId === hospitalId
    ),
    appointments: data.appointments.filter(
      (a) => a.hospitalId === hospitalId
    ),
    reports: data.reports.filter((r) => r.hospitalId === hospitalId),
  };
}
