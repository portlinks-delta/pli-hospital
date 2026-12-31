"use client";

import { useState } from "react";
import Link from "next/link";
import { Plus } from "lucide-react";
import { toast } from "sonner";
import { useData } from "@/components/data-provider";
import { DeleteDialog } from "@/components/delete-dialog";
import { EditButton } from "@/components/edit-button";
import { EmptyState } from "@/components/empty-state";
import { useHospital } from "@/components/hospital-provider";
import { PageHeader } from "@/components/page-header";
import { PatientFormDialog } from "@/components/patient-form-dialog";
import { SearchInput } from "@/components/search-input";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { matchesSearch } from "@/lib/helpers";
import type { Patient } from "@/lib/types";

export default function PatientsPage() {
  const { deleteItem } = useData();
  const { hospital, baseUrl, patients, prescriptions, appointments, reports } =
    useHospital();
  const [search, setSearch] = useState("");
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [selected, setSelected] = useState<Patient | null>(null);

  const filteredPatients = patients.filter((p) =>
    matchesSearch(search, [p.name, p.phone])
  );

  function openForm(patient: Patient | null) {
    setSelected(patient);
    setIsFormOpen(true);
  }

  function handleDelete(patient: Patient) {
    const records = [...prescriptions, ...appointments, ...reports];
    if (records.some((record) => record.patientId === patient.id)) {
      toast.error(
        "This patient has prescriptions, appointments or reports and cannot be deleted"
      );
      return;
    }
    deleteItem("patients", patient.id);
    toast.success("Patient deleted");
  }

  return (
    <>
      <PageHeader title="Patients" description="Patients of this hospital.">
        <Button onClick={() => openForm(null)}>
          <Plus /> Add patient
        </Button>
      </PageHeader>

      <SearchInput
        value={search}
        onChange={setSearch}
        placeholder="Search by name or phone"
      />

      {filteredPatients.length === 0 ? (
        <EmptyState title={search ? "No patients found" : "No patients yet"} />
      ) : (
        <div className="overflow-hidden rounded-2xl border shadow-sm">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Age</TableHead>
                <TableHead>Gender</TableHead>
                <TableHead>Blood group</TableHead>
                <TableHead>Phone</TableHead>
                <TableHead>Address</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredPatients.map((patient) => (
                <TableRow key={patient.id}>
                  <TableCell>
                    <Link
                      href={`${baseUrl}/patients/${patient.id}`}
                      className="font-medium text-primary hover:underline"
                    >
                      {patient.name}
                    </Link>
                  </TableCell>
                  <TableCell>{patient.age}</TableCell>
                  <TableCell>{patient.gender}</TableCell>
                  <TableCell>{patient.bloodGroup}</TableCell>
                  <TableCell>{patient.phone}</TableCell>
                  <TableCell>{patient.address || "-"}</TableCell>
                  <TableCell className="text-right">
                    <EditButton
                      name={patient.name}
                      onClick={() => openForm(patient)}
                    />
                    <DeleteDialog
                      name={patient.name}
                      onDelete={() => handleDelete(patient)}
                    />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}

      {isFormOpen && (
        <PatientFormDialog
          hospitalId={hospital.id}
          patient={selected}
          onClose={() => setIsFormOpen(false)}
        />
      )}
    </>
  );
}
