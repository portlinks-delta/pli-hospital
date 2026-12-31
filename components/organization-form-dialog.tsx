"use client";

import { useState } from "react";
import { toast } from "sonner";
import { useData } from "@/components/data-provider";
import { FormDialog } from "@/components/form-dialog";
import { TextField } from "@/components/form-fields";
import { createId } from "@/lib/helpers";
import type { Organization } from "@/lib/types";

type Props = {
  organization: Organization | null; // null means add new
  onClose: () => void;
};

export function OrganizationFormDialog({ organization, onClose }: Props) {
  const { addItem, updateItem } = useData();
  const [form, setForm] = useState({
    name: organization?.name ?? "",
    email: organization?.email ?? "",
    phone: organization?.phone ?? "",
    address: organization?.address ?? "",
  });

  function handleSave() {
    const isSaved = organization
      ? updateItem("organizations", { ...organization, ...form })
      : addItem("organizations", { id: createId(), ...form });

    if (isSaved) toast.success("Organization saved");
    return isSaved;
  }

  return (
    <FormDialog
      title={organization ? "Edit organization" : "Add organization"}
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
        label="Email"
        type="email"
        value={form.email}
        onChange={(email) => setForm({ ...form, email })}
      />
      <TextField
        label="Phone"
        type="tel"
        value={form.phone}
        onChange={(phone) => setForm({ ...form, phone })}
        required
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
