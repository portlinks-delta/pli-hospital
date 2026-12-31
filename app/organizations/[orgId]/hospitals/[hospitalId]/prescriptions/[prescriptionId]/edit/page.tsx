"use client";

import { useParams } from "next/navigation";
import { useHospital } from "@/components/hospital-provider";
import { NotFoundMessage } from "@/components/not-found-message";
import { PrescriptionForm } from "@/components/prescription-form";

export default function EditPrescriptionPage() {
  const { prescriptionId } = useParams<{ prescriptionId: string }>();
  const { baseUrl, prescriptions } = useHospital();
  const prescription = prescriptions.find((p) => p.id === prescriptionId);

  if (!prescription) {
    return (
      <NotFoundMessage
        name="Prescription"
        backUrl={`${baseUrl}/prescriptions`}
      />
    );
  }

  return <PrescriptionForm prescription={prescription} />;
}
