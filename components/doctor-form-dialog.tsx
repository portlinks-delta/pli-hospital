"use client";

import { useState } from "react";
import { toast } from "sonner";
import { useData } from "@/components/data-provider";
import { FormDialog } from "@/components/form-dialog";
import { TextField } from "@/components/form-fields";
import { PhotoField } from "@/components/photo-field";
import { TimingsEditor } from "@/components/timings-editor";
import { createId, getDefaultTimings } from "@/lib/helpers";
import type { Doctor } from "@/lib/types";

type Props = {
  hospitalId: string;
  doctor: Doctor | null; // null means add new
  onClose: () => void;
};

export function DoctorFormDialog({ hospitalId, doctor, onClose }: Props) {
  const { addItem, updateItem } = useData();
  const [form, setForm] = useState({
    name: doctor?.name ?? "",
    specialization: doctor?.specialization ?? "",
    qualification: doctor?.qualification ?? "",
    phone: doctor?.phone ?? "",
    email: doctor?.email ?? "",
    fee: doctor ? String(doctor.fee) : "",
  });
  const [timings, setTimings] = useState(
    doctor?.timings ?? getDefaultTimings()
  );

  const [photo, setPhoto] = useState(doctor?.photo);

  function handleSave() {
    const values = { ...form, fee: Number(form.fee), timings, photo };

    const isSaved = doctor
      ? updateItem("doctors", { ...doctor, ...values })
      : addItem("doctors", { id: createId(), hospitalId, ...values });

    if (isSaved) toast.success("Doctor saved");
    return isSaved;
  }

  return (
    <FormDialog
      title={doctor ? "Edit doctor" : "Add doctor"}
      onClose={onClose}
      onSave={handleSave}
    >
      <PhotoField
        name={form.name}
        value={photo}
        maxSize={300}
        onChange={setPhoto}
      />
      <TextField
        label="Name"
        value={form.name}
        onChange={(name) => setForm({ ...form, name })}
        className="sm:col-span-2"
        required
      />
      <TextField
        label="Specialization"
        value={form.specialization}
        onChange={(specialization) => setForm({ ...form, specialization })}
        required
      />
      <TextField
        label="Qualification"
        value={form.qualification}
        onChange={(qualification) => setForm({ ...form, qualification })}
      />
      <TextField
        label="Phone"
        type="tel"
        value={form.phone}
        onChange={(phone) => setForm({ ...form, phone })}
        required
      />
      <TextField
        label="Email"
        type="email"
        value={form.email}
        onChange={(email) => setForm({ ...form, email })}
      />
      <TextField
        label="Consultation fee (₹)"
        type="number"
        min={0}
        value={form.fee}
        onChange={(fee) => setForm({ ...form, fee })}
        required
      />
      <div className="grid gap-1.5 sm:col-span-2">
        <p className="text-sm font-medium">Weekly timings</p>
        <TimingsEditor timings={timings} onChange={setTimings} />
      </div>
    </FormDialog>
  );
}
