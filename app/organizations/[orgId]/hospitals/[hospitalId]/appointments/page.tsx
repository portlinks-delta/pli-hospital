"use client";

import { useState } from "react";
import { Check, Plus, X } from "lucide-react";
import { toast } from "sonner";
import { AppointmentFormDialog } from "@/components/appointment-form-dialog";
import { AppointmentTable } from "@/components/appointment-table";
import { useData } from "@/components/data-provider";
import { DeleteDialog } from "@/components/delete-dialog";
import { EditButton } from "@/components/edit-button";
import { EmptyState } from "@/components/empty-state";
import { SelectField } from "@/components/form-fields";
import { useHospital } from "@/components/hospital-provider";
import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import { sortByDateTime } from "@/lib/appointments";
import type { Appointment, AppointmentStatus } from "@/lib/types";

const filters = ["All", "Pending", "Accepted", "Rejected", "Cancelled"].map(
  (value) => ({ value, label: value })
);

export default function AppointmentsPage() {
  const { updateItem, deleteItem } = useData();
  const { hospital, appointments, doctors, patients } = useHospital();
  const [filter, setFilter] = useState("All");
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [selected, setSelected] = useState<Appointment | null>(null);

  const filteredAppointments = sortByDateTime(appointments).filter(
    (a) => filter === "All" || a.status === filter
  );

  function openForm(appointment: Appointment | null) {
    setSelected(appointment);
    setIsFormOpen(true);
  }

  function changeStatus(appointment: Appointment, status: AppointmentStatus) {
    if (updateItem("appointments", { ...appointment, status })) {
      toast.success(`Appointment ${status.toLowerCase()}`);
    }
  }

  function handleDelete(id: string) {
    if (deleteItem("appointments", id)) toast.success("Appointment deleted");
  }

  return (
    <>
      <PageHeader
        title="Appointments"
        description="Accept or reject requests, or add an appointment yourself."
      >
        <Button onClick={() => openForm(null)}>
          <Plus /> Add appointment
        </Button>
      </PageHeader>

      <div className="max-w-48">
        <SelectField
          label="Status"
          value={filter}
          onChange={setFilter}
          options={filters}
        />
      </div>

      {filteredAppointments.length === 0 ? (
        <EmptyState title="No appointments" />
      ) : (
        <AppointmentTable
          appointments={filteredAppointments}
          doctors={doctors}
          patients={patients}
          actions={(appointment) => {
            const patient = patients.find(
              (p) => p.id === appointment.patientId
            );
            const name = `appointment of ${patient?.name}`;

            return (
              <>
                {appointment.status === "Pending" && (
                  <>
                    <Button
                      variant="ghost"
                      size="icon-sm"
                      aria-label={`Accept ${name}`}
                      onClick={() => changeStatus(appointment, "Accepted")}
                    >
                      <Check className="text-primary" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon-sm"
                      aria-label={`Reject ${name}`}
                      onClick={() => changeStatus(appointment, "Rejected")}
                    >
                      <X className="text-destructive" />
                    </Button>
                  </>
                )}
                <EditButton name={name} onClick={() => openForm(appointment)} />
                <DeleteDialog
                  name={name}
                  onDelete={() => handleDelete(appointment.id)}
                />
              </>
            );
          }}
        />
      )}

      {isFormOpen && (
        <AppointmentFormDialog
          hospitalId={hospital.id}
          doctors={doctors}
          patients={patients}
          appointments={appointments}
          appointment={selected}
          onClose={() => setIsFormOpen(false)}
        />
      )}
    </>
  );
}
