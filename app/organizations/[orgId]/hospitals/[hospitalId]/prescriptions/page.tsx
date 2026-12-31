"use client";

import { useState } from "react";
import Link from "next/link";
import { Pencil, Plus } from "lucide-react";
import { toast } from "sonner";
import { useData } from "@/components/data-provider";
import { DeleteDialog } from "@/components/delete-dialog";
import { EmptyState } from "@/components/empty-state";
import { useHospital } from "@/components/hospital-provider";
import { PageHeader } from "@/components/page-header";
import { PrescriptionTable } from "@/components/prescription-table";
import { SearchInput } from "@/components/search-input";
import { Button } from "@/components/ui/button";
import { matchesSearch } from "@/lib/helpers";

export default function PrescriptionsPage() {
  const { deleteItem } = useData();
  const { baseUrl, prescriptions, patients, doctors } = useHospital();
  const [search, setSearch] = useState("");

  const listUrl = `${baseUrl}/prescriptions`;

  function getPatientName(patientId: string) {
    return patients.find((p) => p.id === patientId)?.name ?? "";
  }

  function getDoctorName(doctorId: string) {
    return doctors.find((d) => d.id === doctorId)?.name ?? "";
  }

  const filteredPrescriptions = prescriptions.filter((p) =>
    matchesSearch(search, [
      getPatientName(p.patientId),
      getDoctorName(p.doctorId),
      p.diagnosis,
    ])
  );

  function handleDelete(id: string) {
    if (deleteItem("prescriptions", id)) toast.success("Prescription deleted");
  }

  return (
    <>
      <PageHeader
        title="Prescriptions"
        description="Prescriptions written in this hospital."
      >
        <Button asChild>
          <Link href={`${listUrl}/new`}>
            <Plus /> New prescription
          </Link>
        </Button>
      </PageHeader>

      <SearchInput
        value={search}
        onChange={setSearch}
        placeholder="Search by patient, doctor or diagnosis"
      />

      {filteredPrescriptions.length === 0 ? (
        <EmptyState
          title={search ? "No prescriptions found" : "No prescriptions yet"}
        />
      ) : (
        <PrescriptionTable
          prescriptions={filteredPrescriptions}
          doctors={doctors}
          patients={patients}
          baseUrl={listUrl}
          actions={(prescription) => {
            const name = `prescription of ${getPatientName(prescription.patientId)}`;
            return (
              <>
                <Button asChild variant="ghost" size="icon-sm">
                  <Link
                    href={`${listUrl}/${prescription.id}/edit`}
                    aria-label={`Edit ${name}`}
                  >
                    <Pencil />
                  </Link>
                </Button>
                <DeleteDialog
                  name={name}
                  onDelete={() => handleDelete(prescription.id)}
                />
              </>
            );
          }}
        />
      )}
    </>
  );
}
