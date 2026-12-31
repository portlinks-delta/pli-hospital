"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { useData } from "@/components/data-provider";
import { EmptyState } from "@/components/empty-state";
import { SelectField, TextField } from "@/components/form-fields";
import { useHospital } from "@/components/hospital-provider";
import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { createId, getMedicineLabel, getToday } from "@/lib/helpers";
import type { Prescription, PrescriptionItem } from "@/lib/types";

const frequencies = [
  "Once a day",
  "Twice a day",
  "Three times a day",
  "Four times a day",
  "At bedtime",
  "When needed",
].map((value) => ({ value, label: value }));

const emptyItem: PrescriptionItem = {
  medicineName: "",
  dosage: "",
  frequency: "",
  days: "",
  instructions: "",
};

function getFormValues(prescription: Prescription | null) {
  return {
    patientId: prescription?.patientId ?? "",
    doctorId: prescription?.doctorId ?? "",
    date: prescription?.date ?? getToday(),
    diagnosis: prescription?.diagnosis ?? "",
    notes: prescription?.notes ?? "",
  };
}

type Props = {
  prescription: Prescription | null; // null means add new
};

export function PrescriptionForm({ prescription }: Props) {
  const router = useRouter();
  const { addItem, updateItem } = useData();
  const { hospital, baseUrl, patients, doctors, medicines } = useHospital();
  const [form, setForm] = useState(() => getFormValues(prescription));
  const [items, setItems] = useState(prescription?.items ?? [emptyItem]);

  // With a pharmacy we pick from its medicines, otherwise we type the name
  const canPickMedicine = hospital.hasPharmacy && medicines.length > 0;
  // Also keep the names already chosen, their medicine may be deleted now
  const medicineNames = [
    ...medicines.map(getMedicineLabel),
    ...items.map((item) => item.medicineName).filter(Boolean),
  ];
  const medicineOptions = [...new Set(medicineNames)].map((value) => ({
    value,
    label: value,
  }));

  function updateItemAt(index: number, changes: Partial<PrescriptionItem>) {
    setItems(
      items.map((item, i) => (i === index ? { ...item, ...changes } : item))
    );
  }

  // Next.js keeps this page in memory, so clear the form for next time
  function resetForm() {
    setForm(getFormValues(prescription));
    setItems(prescription?.items ?? [emptyItem]);
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const id = prescription?.id ?? createId();
    const values = { id, hospitalId: hospital.id, ...form, items };

    const isSaved = prescription
      ? updateItem("prescriptions", values)
      : addItem("prescriptions", values);
    if (!isSaved) return;

    toast.success("Prescription saved");
    if (!prescription) resetForm();
    router.push(`${baseUrl}/prescriptions/${id}`);
  }

  if (patients.length === 0 || doctors.length === 0) {
    return (
      <EmptyState
        title="Add a patient and a doctor first"
        description="A prescription needs at least one patient and one doctor."
      >
        <div className="flex gap-2">
          <Button asChild variant="outline">
            <Link href={`${baseUrl}/patients`}>Patients</Link>
          </Button>
          <Button asChild variant="outline">
            <Link href={`${baseUrl}/doctors`}>Doctors</Link>
          </Button>
        </div>
      </EmptyState>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <PageHeader
        title={prescription ? "Edit prescription" : "New prescription"}
      />

      <Card>
        <CardHeader>
          <CardTitle>Details</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-4 sm:grid-cols-2">
          <SelectField
            label="Patient"
            value={form.patientId}
            onChange={(patientId) => setForm({ ...form, patientId })}
            options={patients.map((p) => ({
              value: p.id,
              label: `${p.name} (${p.phone})`,
            }))}
            placeholder="Select patient"
            required
          />
          <SelectField
            label="Doctor"
            value={form.doctorId}
            onChange={(doctorId) => setForm({ ...form, doctorId })}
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
            value={form.date}
            onChange={(date) => setForm({ ...form, date })}
            required
          />
          <TextField
            label="Diagnosis"
            value={form.diagnosis}
            onChange={(diagnosis) => setForm({ ...form, diagnosis })}
            required
          />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Medicines</CardTitle>
          {!canPickMedicine && (
            <p className="text-muted-foreground">
              {hospital.hasPharmacy
                ? "The pharmacy has no medicines yet, so type the medicine name."
                : "This hospital has no pharmacy, so type the medicine name."}
            </p>
          )}
        </CardHeader>
        <CardContent className="space-y-4">
          {items.map((item, index) => (
            <div
              key={index}
              className="grid gap-4 rounded-lg border p-4 sm:grid-cols-2 lg:grid-cols-3"
            >
              {canPickMedicine ? (
                <SelectField
                  label="Medicine"
                  value={item.medicineName}
                  onChange={(medicineName) =>
                    updateItemAt(index, { medicineName })
                  }
                  options={medicineOptions}
                  placeholder="Select medicine"
                  required
                />
              ) : (
                <TextField
                  label="Medicine"
                  value={item.medicineName}
                  onChange={(medicineName) =>
                    updateItemAt(index, { medicineName })
                  }
                  required
                />
              )}
              <TextField
                label="Dosage"
                value={item.dosage}
                onChange={(dosage) => updateItemAt(index, { dosage })}
                placeholder="e.g. 1 tablet"
                required
              />
              <SelectField
                label="Frequency"
                value={item.frequency}
                onChange={(frequency) => updateItemAt(index, { frequency })}
                options={frequencies}
                required
              />
              <TextField
                label="Days"
                type="number"
                min={1}
                value={item.days}
                onChange={(days) => updateItemAt(index, { days })}
                required
              />
              <TextField
                label="Instructions"
                value={item.instructions}
                onChange={(instructions) =>
                  updateItemAt(index, { instructions })
                }
                placeholder="e.g. After food"
              />
              {items.length > 1 && (
                <Button
                  type="button"
                  variant="outline"
                  className="self-end justify-self-start"
                  onClick={() => setItems(items.filter((_, i) => i !== index))}
                >
                  <Trash2 /> Remove
                </Button>
              )}
            </div>
          ))}
          <Button
            type="button"
            variant="outline"
            onClick={() => setItems([...items, emptyItem])}
          >
            <Plus /> Add medicine
          </Button>
        </CardContent>
      </Card>

      <div className="grid gap-1.5">
        <Label htmlFor="notes">Notes</Label>
        <Textarea
          id="notes"
          value={form.notes}
          onChange={(e) => setForm({ ...form, notes: e.target.value })}
          placeholder="Advice for the patient"
        />
      </div>

      <div className="flex gap-2">
        <Button type="submit">Save prescription</Button>
        <Button asChild variant="outline">
          <Link href={`${baseUrl}/prescriptions`} onClick={resetForm}>
            Cancel
          </Link>
        </Button>
      </div>
    </form>
  );
}
