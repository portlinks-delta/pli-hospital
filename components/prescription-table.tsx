import Link from "next/link";
import { Eye } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { formatDate } from "@/lib/helpers";
import type { Doctor, Patient, Prescription } from "@/lib/types";

type Props = {
  prescriptions: Prescription[];
  doctors: Doctor[];
  patients?: Patient[]; // shows the patient column when given
  baseUrl: string; // the prescriptions page, used for the view link
  actions?: (prescription: Prescription) => React.ReactNode;
};

export function PrescriptionTable({
  prescriptions,
  doctors,
  patients,
  baseUrl,
  actions,
}: Props) {
  // Newest first
  const sorted = [...prescriptions].sort((a, b) =>
    b.date.localeCompare(a.date)
  );

  return (
    <div className="overflow-hidden rounded-2xl border shadow-sm">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Date</TableHead>
            {patients && <TableHead>Patient</TableHead>}
            <TableHead>Doctor</TableHead>
            <TableHead>Diagnosis</TableHead>
            <TableHead>Medicines</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {sorted.map((prescription) => (
            <TableRow key={prescription.id}>
              <TableCell>{formatDate(prescription.date)}</TableCell>
              {patients && (
                <TableCell className="font-medium">
                  {patients.find((p) => p.id === prescription.patientId)?.name}
                </TableCell>
              )}
              <TableCell>
                {doctors.find((d) => d.id === prescription.doctorId)?.name}
              </TableCell>
              <TableCell>{prescription.diagnosis}</TableCell>
              <TableCell>{prescription.items.length}</TableCell>
              <TableCell className="text-right">
                <Button asChild variant="ghost" size="icon-sm">
                  <Link
                    href={`${baseUrl}/${prescription.id}`}
                    aria-label={`View prescription for ${prescription.diagnosis}`}
                  >
                    <Eye />
                  </Link>
                </Button>
                {actions?.(prescription)}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
