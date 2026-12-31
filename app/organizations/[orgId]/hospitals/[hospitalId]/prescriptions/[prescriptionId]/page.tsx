"use client";

import { useParams } from "next/navigation";
import { useHospital } from "@/components/hospital-provider";
import { NotFoundMessage } from "@/components/not-found-message";
import { PrescriptionView } from "@/components/prescription-view";

export default function PrescriptionPage() {
  const { prescriptionId } = useParams<{ prescriptionId: string }>();
  const { hospital, baseUrl, prescriptions, patients, doctors } = useHospital();

  const listUrl = `${baseUrl}/prescriptions`;
  const prescription = prescriptions.find((p) => p.id === prescriptionId);

  if (!prescription) {
    return <NotFoundMessage name="Prescription" backUrl={listUrl} />;
  }

  return (
    <PrescriptionView
      prescription={prescription}
      hospital={hospital}
      patient={patients.find((p) => p.id === prescription.patientId)}
      doctor={doctors.find((d) => d.id === prescription.doctorId)}
      backUrl={listUrl}
      editUrl={`${listUrl}/${prescription.id}/edit`}
    />
  );
}
