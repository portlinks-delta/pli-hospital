"use client";

import { useState } from "react";
import { toast } from "sonner";
import { useData } from "@/components/data-provider";
import { FormDialog } from "@/components/form-dialog";
import { TextField } from "@/components/form-fields";
import { PhotoField } from "@/components/photo-field";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { createId, getDefaultTimings } from "@/lib/helpers";
import type { Hospital } from "@/lib/types";

type Props = {
  organizationId: string;
  hospital: Hospital | null; // null means add new
  onClose: () => void;
};

export function HospitalFormDialog({
  organizationId,
  hospital,
  onClose,
}: Props) {
  const { addItem, updateItem } = useData();
  const [form, setForm] = useState({
    name: hospital?.name ?? "",
    phone: hospital?.phone ?? "",
    address: hospital?.address ?? "",
    city: hospital?.city ?? "",
    hasPharmacy: hospital?.hasPharmacy ?? false,
  });
  const [pharmacy, setPharmacy] = useState(
    hospital?.pharmacy ?? { name: "", licenceNo: "", phone: "" }
  );

  const [photo, setPhoto] = useState(hospital?.photo);

  function handleSave() {
    const isSaved = hospital
      ? updateItem("hospitals", { ...hospital, ...form, pharmacy, photo })
      : addItem("hospitals", {
          id: createId(),
          organizationId,
          ...form,
          pharmacy,
          photo,
          timings: getDefaultTimings(),
        });

    if (isSaved) toast.success("Hospital saved");
    return isSaved;
  }

  return (
    <FormDialog
      title={hospital ? "Edit hospital" : "Add hospital"}
      onClose={onClose}
      onSave={handleSave}
    >
      <PhotoField
        name={form.name}
        value={photo}
        maxSize={700}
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
        label="Phone"
        type="tel"
        value={form.phone}
        onChange={(phone) => setForm({ ...form, phone })}
        required
      />
      <TextField
        label="City"
        value={form.city}
        onChange={(city) => setForm({ ...form, city })}
        required
      />
      <TextField
        label="Address"
        value={form.address}
        onChange={(address) => setForm({ ...form, address })}
        className="sm:col-span-2"
      />

      <div className="flex items-center justify-between rounded-lg border p-3 sm:col-span-2">
        <Label htmlFor="has-pharmacy">Has pharmacy?</Label>
        <Switch
          id="has-pharmacy"
          checked={form.hasPharmacy}
          onCheckedChange={(hasPharmacy) => setForm({ ...form, hasPharmacy })}
        />
      </div>

      {form.hasPharmacy && (
        <>
          <TextField
            label="Pharmacy name"
            value={pharmacy.name}
            onChange={(name) => setPharmacy({ ...pharmacy, name })}
            className="sm:col-span-2"
            required
          />
          <TextField
            label="Licence no."
            value={pharmacy.licenceNo}
            onChange={(licenceNo) => setPharmacy({ ...pharmacy, licenceNo })}
            required
          />
          <TextField
            label="Pharmacy phone"
            type="tel"
            value={pharmacy.phone}
            onChange={(phone) => setPharmacy({ ...pharmacy, phone })}
          />
        </>
      )}
    </FormDialog>
  );
}
