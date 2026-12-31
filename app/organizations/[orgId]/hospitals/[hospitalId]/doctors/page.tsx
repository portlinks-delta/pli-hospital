"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { toast } from "sonner";
import { useData } from "@/components/data-provider";
import { DeleteDialog } from "@/components/delete-dialog";
import { DoctorFormDialog } from "@/components/doctor-form-dialog";
import { EditButton } from "@/components/edit-button";
import { EmptyState } from "@/components/empty-state";
import { useHospital } from "@/components/hospital-provider";
import { PageHeader } from "@/components/page-header";
import { Photo } from "@/components/photo";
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
import { formatPrice, matchesSearch } from "@/lib/helpers";
import type { Doctor } from "@/lib/types";

export default function DoctorsPage() {
  const { deleteItem } = useData();
  const { hospital, doctors, prescriptions, appointments } = useHospital();
  const [search, setSearch] = useState("");
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [selected, setSelected] = useState<Doctor | null>(null);

  const filteredDoctors = doctors.filter((d) =>
    matchesSearch(search, [d.name, d.specialization, d.phone])
  );

  function openForm(doctor: Doctor | null) {
    setSelected(doctor);
    setIsFormOpen(true);
  }

  function handleDelete(doctor: Doctor) {
    if (
      prescriptions.some((p) => p.doctorId === doctor.id) ||
      appointments.some((a) => a.doctorId === doctor.id)
    ) {
      toast.error(
        "This doctor has prescriptions or appointments and cannot be deleted"
      );
      return;
    }
    deleteItem("doctors", doctor.id);
    toast.success("Doctor deleted");
  }

  return (
    <>
      <PageHeader title="Doctors" description="Doctors of this hospital.">
        <Button onClick={() => openForm(null)}>
          <Plus /> Add doctor
        </Button>
      </PageHeader>

      <SearchInput
        value={search}
        onChange={setSearch}
        placeholder="Search by name, specialization or phone"
      />

      {filteredDoctors.length === 0 ? (
        <EmptyState title={search ? "No doctors found" : "No doctors yet"} />
      ) : (
        <div className="overflow-hidden rounded-2xl border shadow-sm">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Specialization</TableHead>
                <TableHead>Phone</TableHead>
                <TableHead>Fee</TableHead>
                <TableHead>Available days</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredDoctors.map((doctor) => (
                <TableRow key={doctor.id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Photo src={doctor.photo} name={doctor.name} />
                      <div>
                        <p className="font-medium">{doctor.name}</p>
                        <p className="text-xs text-muted-foreground">
                          {doctor.qualification}
                        </p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>{doctor.specialization}</TableCell>
                  <TableCell>{doctor.phone}</TableCell>
                  <TableCell>{formatPrice(doctor.fee)}</TableCell>
                  <TableCell>
                    {doctor.timings
                      .filter((t) => t.isOpen)
                      .map((t) => t.day.slice(0, 3))
                      .join(", ") || "Not available"}
                  </TableCell>
                  <TableCell className="text-right">
                    <EditButton
                      name={doctor.name}
                      onClick={() => openForm(doctor)}
                    />
                    <DeleteDialog
                      name={doctor.name}
                      onDelete={() => handleDelete(doctor)}
                    />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}

      {isFormOpen && (
        <DoctorFormDialog
          hospitalId={hospital.id}
          doctor={selected}
          onClose={() => setIsFormOpen(false)}
        />
      )}
    </>
  );
}
