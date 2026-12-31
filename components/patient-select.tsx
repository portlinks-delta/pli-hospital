"use client";

import { useData } from "@/components/data-provider";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";

// Chooses which patient the customer side belongs to
export function PatientSelect({ className }: { className?: string }) {
  const { data, customerId, setCustomerId } = useData();

  return (
    <Select value={customerId} onValueChange={setCustomerId}>
      <SelectTrigger className={cn("w-full", className)} aria-label="Customer">
        <SelectValue placeholder="Select a customer" />
      </SelectTrigger>
      <SelectContent>
        {data.patients.map((patient) => {
          const hospital = data.hospitals.find(
            (h) => h.id === patient.hospitalId
          );
          return (
            <SelectItem key={patient.id} value={patient.id}>
              {patient.name} ({hospital?.name})
            </SelectItem>
          );
        })}
      </SelectContent>
    </Select>
  );
}
