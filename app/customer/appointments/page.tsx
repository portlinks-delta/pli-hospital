"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { toast } from "sonner";
import { AppointmentFormDialog } from "@/components/appointment-form-dialog";
import { AppointmentTable } from "@/components/appointment-table";
import { useCustomer } from "@/components/customer-provider";
import { useData } from "@/components/data-provider";
import { EmptyState } from "@/components/empty-state";
import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import { sortByDateTime } from "@/lib/appointments";
import type { Appointment } from "@/lib/types";

export default function CustomerAppointmentsPage() {
  const { updateItem } = useData();
  const { patient, hospital, doctors, appointments, hospitalAppointments } =
    useCustomer();
  const [isFormOpen, setIsFormOpen] = useState(false);

  function handleCancel(appointment: Appointment) {
    const isSaved = updateItem("appointments", {
      ...appointment,
      status: "Cancelled",
    });
    if (isSaved) toast.success("Request cancelled");
  }

  return (
    <>
      <PageHeader
        title="My appointments"
        description="The hospital accepts or rejects your request."
      >
        <Button onClick={() => setIsFormOpen(true)}>
          <Plus /> Request appointment
        </Button>
      </PageHeader>

      {appointments.length === 0 ? (
        <EmptyState title="No appointments yet" />
      ) : (
        <AppointmentTable
          appointments={sortByDateTime(appointments).reverse()}
          doctors={doctors}
          actions={(appointment) =>
            appointment.status === "Pending" && (
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleCancel(appointment)}
              >
                Cancel request
              </Button>
            )
          }
        />
      )}

      {isFormOpen && (
        <AppointmentFormDialog
          hospitalId={hospital.id}
          doctors={doctors}
          appointments={hospitalAppointments}
          appointment={null}
          patientId={patient.id}
          onClose={() => setIsFormOpen(false)}
        />
      )}
    </>
  );
}
