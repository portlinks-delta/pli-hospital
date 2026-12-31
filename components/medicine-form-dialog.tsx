"use client";

import { useState } from "react";
import { toast } from "sonner";
import { useData } from "@/components/data-provider";
import { FormDialog } from "@/components/form-dialog";
import { SelectField, TextField } from "@/components/form-fields";
import { createId, medicineTypes } from "@/lib/helpers";
import type { Medicine } from "@/lib/types";

const typeOptions = medicineTypes.map((value) => ({ value, label: value }));

type Props = {
  hospitalId: string;
  medicine: Medicine | null; // null means add new
  onClose: () => void;
};

export function MedicineFormDialog({ hospitalId, medicine, onClose }: Props) {
  const { addItem, updateItem } = useData();
  const [form, setForm] = useState({
    name: medicine?.name ?? "",
    type: medicine?.type ?? "Tablet",
    strength: medicine?.strength ?? "",
    manufacturer: medicine?.manufacturer ?? "",
    price: medicine ? String(medicine.price) : "",
    stock: medicine ? String(medicine.stock) : "",
    expiryDate: medicine?.expiryDate ?? "",
  });

  function handleSave() {
    const values = {
      ...form,
      price: Number(form.price),
      stock: Number(form.stock),
    };

    const isSaved = medicine
      ? updateItem("medicines", { ...medicine, ...values })
      : addItem("medicines", { id: createId(), hospitalId, ...values });

    if (isSaved) toast.success("Medicine saved");
    return isSaved;
  }

  return (
    <FormDialog
      title={medicine ? "Edit medicine" : "Add medicine"}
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
      <SelectField
        label="Type"
        value={form.type}
        onChange={(type) => setForm({ ...form, type })}
        options={typeOptions}
        required
      />
      <TextField
        label="Strength"
        value={form.strength}
        onChange={(strength) => setForm({ ...form, strength })}
        placeholder="e.g. 500mg"
        required
      />
      <TextField
        label="Manufacturer"
        value={form.manufacturer}
        onChange={(manufacturer) => setForm({ ...form, manufacturer })}
      />
      <TextField
        label="Price (₹)"
        type="number"
        min={0}
        step="0.01"
        value={form.price}
        onChange={(price) => setForm({ ...form, price })}
        required
      />
      <TextField
        label="Stock"
        type="number"
        min={0}
        value={form.stock}
        onChange={(stock) => setForm({ ...form, stock })}
        required
      />
      <TextField
        label="Expiry date"
        type="date"
        value={form.expiryDate}
        onChange={(expiryDate) => setForm({ ...form, expiryDate })}
        required
      />
    </FormDialog>
  );
}
