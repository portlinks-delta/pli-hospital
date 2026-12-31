"use client";

import { useState } from "react";
import { toast } from "sonner";
import { useData } from "@/components/data-provider";
import { FormDialog } from "@/components/form-dialog";
import { TextField } from "@/components/form-fields";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { createId } from "@/lib/helpers";
import type { Service } from "@/lib/types";

type Props = {
  hospitalId: string;
  service: Service | null; // null means add new
  onClose: () => void;
};

export function ServiceFormDialog({ hospitalId, service, onClose }: Props) {
  const { addItem, updateItem } = useData();
  const [form, setForm] = useState({
    name: service?.name ?? "",
    category: service?.category ?? "",
    price: service ? String(service.price) : "",
    active: service?.active ?? true,
  });

  function handleSave() {
    const values = { ...form, price: Number(form.price) };

    const isSaved = service
      ? updateItem("services", { ...service, ...values })
      : addItem("services", { id: createId(), hospitalId, ...values });

    if (isSaved) toast.success("Service saved");
    return isSaved;
  }

  return (
    <FormDialog
      title={service ? "Edit service" : "Add service"}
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
        label="Category"
        value={form.category}
        onChange={(category) => setForm({ ...form, category })}
        placeholder="e.g. Diagnostics"
        required
      />
      <TextField
        label="Price (₹)"
        type="number"
        min={0}
        value={form.price}
        onChange={(price) => setForm({ ...form, price })}
        required
      />
      <div className="flex items-center justify-between rounded-lg border p-3 sm:col-span-2">
        <Label htmlFor="service-active">Active</Label>
        <Switch
          id="service-active"
          checked={form.active}
          onCheckedChange={(active) => setForm({ ...form, active })}
        />
      </div>
    </FormDialog>
  );
}
