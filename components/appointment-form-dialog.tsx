"use client";

import { useState } from "react";
import { toast } from "sonner";
import { useData } from "@/components/data-provider";
import { FormDialog } from "@/components/form-dialog";
import { SelectField, TextField } from "@/components/form-fields";
import { getFreeSlots } from "@/lib/appointments";
import { createId, getToday } from "@/lib/helpers";
import type {
  Appointment,
  AppointmentStatus,
  Doctor,
  Patient,
} from "@/lib/types";

const statuses = ["Pending", "Accepted", "Rejected", "Cancelled"].map(
  (value) => ({ value, label: value })
);

type Props = {
  hospitalId: string;
  doctors: Doctor[];
  appointments: Appointment[]; // all of the hospital, to find free times
  appointment: Appointment | null; // null means add new
  patients?: Patient[]; // admin chooses the patient and status
  patientId?: string; // customer side, always the same patient
  onClose: () => void;
};

export function AppointmentFormDialog({
  hospitalId,
  doctors,
  appointments,
  appointment,
  patients,
  patientId = "",
  onClose,
}: Props) {
  const { addItem, updateItem } = useData();
  const [form, setForm] = useState({
    patientId: appointment?.patientId ?? patientId,
    doctorId: appointment?.doctorId ?? "",
    date: appointment?.date ?? getToday(),
    time: appointment?.time ?? "",
    reason: appointment?.reason ?? "",
    status: appointment?.status ?? (patients ? "Accepted" : "Pending"),
  });

  const doctor = doctors.find((d) => d.id === form.doctorId);
  const slots =
    doctor && form.date
      ? getFreeSlots(doctor, form.date, appointments, appointment)
      : [];

  function handleSave() {
    // The time can be taken in another tab while this form is open
    if (!slots.includes(form.time)) {
      toast.error("This time is not free. Please choose another one");
      return false;
    }

    const isSaved = appointment
      ? updateItem("appointments", { ...appointment, ...form })
      : addItem("appointments", { id: createId(), hospitalId, ...form });

    if (isSaved) {
      toast.success(patients ? "Appointment saved" : "Appointment requested");
    }
    return isSaved;
  }

  let title = "Request appointment";
  if (patients) title = appointment ? "Edit appointment" : "Add appointment";

  return (
    <FormDialog title={title} onClose={onClose} onSave={handleSave}>
      {patients && (
        <SelectField
          label="Patient"
          value={form.patientId}
          onChange={(value) => setForm({ ...form, patientId: value })}
          options={patients.map((p) => ({ value: p.id, label: p.name }))}
          placeholder="Select patient"
          required
        />
      )}
      <SelectField
        label="Doctor"
        value={form.doctorId}
        onChange={(doctorId) => setForm({ ...form, doctorId, time: "" })}
        options={doctors.map((d) => ({
          value: d.id,
          label: `${d.name} (${d.specialization})`,
        }))}
        placeholder="Select doctor"
        required
      />
      <TextField
        label="Date"
        type="date"
        min={appointment ? undefined : getToday()}
        value={form.date}
        onChange={(date) => setForm({ ...form, date, time: "" })}
        required
      />
      <div className="grid content-start gap-1.5">
        <SelectField
          label="Time"
          value={form.time}
          onChange={(time) => setForm({ ...form, time })}
          options={slots.map((slot) => ({ value: slot, label: slot }))}
          placeholder="Select time"
          required
        />
        {doctor && slots.length === 0 && (
          <p className="text-xs text-destructive">
            No free time on this date. Try another date.
          </p>
        )}
      </div>
      {patients && (
        <SelectField
          label="Status"
          value={form.status}
          onChange={(status) =>
            setForm({ ...form, status: status as AppointmentStatus })
          }
          options={statuses}
          required
        />
      )}
      <TextField
        label="Reason"
        value={form.reason}
        onChange={(reason) => setForm({ ...form, reason })}
        placeholder="e.g. Fever since two days"
        className="sm:col-span-2"
        required
      />
    </FormDialog>
  );
}
