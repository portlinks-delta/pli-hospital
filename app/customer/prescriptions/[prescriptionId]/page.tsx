"use client";

import { useParams } from "next/navigation";
import { useCustomer } from "@/components/customer-provider";
import { NotFoundMessage } from "@/components/not-found-message";
import { PrescriptionView } from "@/components/prescription-view";

export default function CustomerPrescriptionPage() {
  const { prescriptionId } = useParams<{ prescriptionId: string }>();
  const { patient, hospital, prescriptions, doctors } = useCustomer();

  // Only searches in the customer's own prescriptions
  const prescription = prescriptions.find((p) => p.id === prescriptionId);

  if (!prescription) {
    return (
      <NotFoundMessage name="Prescription" backUrl="/customer/prescriptions" />
    );
  }

  return (
    <PrescriptionView
      prescription={prescription}
      hospital={hospital}
      patient={patient}
      doctor={doctors.find((d) => d.id === prescription.doctorId)}
      backUrl="/customer/prescriptions"
    />
  );
}
