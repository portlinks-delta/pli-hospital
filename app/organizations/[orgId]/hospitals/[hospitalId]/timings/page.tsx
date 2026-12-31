"use client";

import { useState } from "react";
import { toast } from "sonner";
import { useData } from "@/components/data-provider";
import { SelectField } from "@/components/form-fields";
import { useHospital } from "@/components/hospital-provider";
import { PageHeader } from "@/components/page-header";
import { TimingsForm } from "@/components/timings-form";
import type { Timing } from "@/lib/types";

export default function TimingsPage() {
  const { updateItem } = useData();
  const { hospital, doctors } = useHospital();
  const [selectedId, setSelectedId] = useState(hospital.id);

  // No doctor selected means the hospital itself
  const doctor = doctors.find((d) => d.id === selectedId);
  const savedTimings = doctor ? doctor.timings : hospital.timings;

  function handleSave(timings: Timing[]) {
    const isSaved = doctor
      ? updateItem("doctors", { ...doctor, timings })
      : updateItem("hospitals", { ...hospital, timings });
    if (isSaved) toast.success("Timings saved");
  }

  return (
    <>
      <PageHeader
        title="Timings"
        description="Customers can only request appointments inside the doctor's timings."
      />

      <div className="max-w-sm">
        <SelectField
          label="Timings of"
          value={doctor ? doctor.id : hospital.id}
          onChange={setSelectedId}
          options={[
            { value: hospital.id, label: `${hospital.name} (hospital)` },
            ...doctors.map((d) => ({ value: d.id, label: d.name })),
          ]}
        />
      </div>

      {/* The key loads the form again when the saved timings change */}
      <TimingsForm
        key={selectedId + JSON.stringify(savedTimings)}
        savedTimings={savedTimings}
        onSave={handleSave}
      />
    </>
  );
}
