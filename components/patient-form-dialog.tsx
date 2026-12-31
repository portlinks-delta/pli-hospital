"use client";

import { useState } from "react";
import { toast } from "sonner";
import { useData } from "@/components/data-provider";
import { FormDialog } from "@/components/form-dialog";
import { SelectField, TextField } from "@/components/form-fields";
import { createId } from "@/lib/helpers";
import type { Patient } from "@/lib/types";

const genders = ["Male", "Female", "Other"].map((value) => ({
  value,
  label: value,
}));

const bloodGroups = [
  "Not known",
  "A+",
  "A-",
  "B+",
  "B-",
  "AB+",
  "AB-",
  "O+",
  "O-",
].map((value) => ({ value, label: value }));

type Props = {
  hospitalId: string;
  patient: Patient | null; // null means add new
  onClose: () => void;
};

export function PatientFormDialog({ hospitalId, patient, onClose }: Props) {
  const { addItem, updateItem } = useData();
  const [form, setForm] = useState({
    name: patient?.name ?? "",
    age: patient ? String(patient.age) : "",
    gender: patient?.gender ?? "",
    phone: patient?.phone ?? "",
    bloodGroup: patient?.bloodGroup ?? "Not known",
    address: patient?.address ?? "",
  });

  function handleSave() {
    const values = { ...form, age: Number(form.age) };

    const isSaved = patient
      ? updateItem("patients", { ...patient, ...values })
      : addItem("patients", { id: createId(), hospitalId, ...values });

    if (isSaved) toast.success("Patient saved");
    return isSaved;
  }

  return (
    <FormDialog
      title={patient ? "Edit patient" : "Add patient"}
      onClose={onClose}
      onSave={handleSave}
    >
      <TextField
        label="Name"
        value={form.name}
        onChange={(name) => setForm({ ...form, name })}
        className="sm:col-span-2"
        required
      />
      <TextField
        label="Age"
        type="number"
        min={0}
        max={130}
        value={form.age}
        onChange={(age) => setForm({ ...form, age })}
        required
      />
      <SelectField
        label="Gender"
        value={form.gender}
        onChange={(gender) => setForm({ ...form, gender })}
        options={genders}
        required
      />
      <TextField
        label="Phone"
        type="tel"
        value={form.phone}
        onChange={(phone) => setForm({ ...form, phone })}
        required
      />
      <SelectField
        label="Blood group"
        value={form.bloodGroup}
        onChange={(bloodGroup) => setForm({ ...form, bloodGroup })}
        options={bloodGroups}
      />
      <TextField
        label="Address"
        value={form.address}
        onChange={(address) => setForm({ ...form, address })}
        className="sm:col-span-2"
      />
    </FormDialog>
  );
}
