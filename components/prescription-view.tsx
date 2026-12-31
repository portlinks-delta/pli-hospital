"use client";

import Link from "next/link";
import { ArrowLeft, Pencil, Printer } from "lucide-react";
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
import type { Doctor, Hospital, Patient, Prescription } from "@/lib/types";

type Props = {
  prescription: Prescription;
  hospital: Hospital;
  patient?: Patient;
  doctor?: Doctor;
  backUrl: string;
  editUrl?: string; // only for the admin
};

// Used by the admin side and the customer side
export function PrescriptionView({
  prescription,
  hospital,
  patient,
  doctor,
  backUrl,
  editUrl,
}: Props) {
  return (
    <>
      <div className="flex justify-between print:hidden">
        <Button asChild variant="ghost">
          <Link href={backUrl}>
            <ArrowLeft /> All prescriptions
          </Link>
        </Button>
        <div className="flex gap-2">
          {editUrl && (
            <Button asChild variant="outline">
              <Link href={editUrl}>
                <Pencil /> Edit
              </Link>
            </Button>
          )}
          <Button onClick={() => window.print()}>
            <Printer /> Print
          </Button>
        </div>
      </div>

      <div className="space-y-6 rounded-xl border p-6 print:border-0 print:p-0">
        <div className="flex flex-wrap justify-between gap-4 border-b pb-4">
          <div>
            <h1 className="font-heading text-xl font-semibold">
              {hospital.name}
            </h1>
            <p className="text-sm text-muted-foreground">
              {[hospital.address, hospital.city].filter(Boolean).join(", ")}
            </p>
            <p className="text-sm text-muted-foreground">{hospital.phone}</p>
          </div>
          <div className="text-sm">
            <p className="font-medium">{doctor?.name}</p>
            <p>{doctor?.qualification}</p>
            <p>{doctor?.specialization}</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 text-sm">
          <p>
            <span className="text-muted-foreground">Patient: </span>
            {patient?.name}
          </p>
          <p>
            <span className="text-muted-foreground">Date: </span>
            {formatDate(prescription.date)}
          </p>
          <p>
            <span className="text-muted-foreground">Age / Gender: </span>
            {patient?.age} / {patient?.gender}
          </p>
          <p>
            <span className="text-muted-foreground">Phone: </span>
            {patient?.phone}
          </p>
          <p className="col-span-2">
            <span className="text-muted-foreground">Diagnosis: </span>
            {prescription.diagnosis}
          </p>
        </div>

        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Medicine</TableHead>
              <TableHead>Dosage</TableHead>
              <TableHead>Frequency</TableHead>
              <TableHead>Days</TableHead>
              <TableHead>Instructions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {prescription.items.map((item, index) => (
              <TableRow key={index}>
                <TableCell className="font-medium">
                  {item.medicineName}
                </TableCell>
                <TableCell>{item.dosage}</TableCell>
                <TableCell>{item.frequency}</TableCell>
                <TableCell>{item.days}</TableCell>
                <TableCell>{item.instructions || "-"}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>

        {prescription.notes && (
          <div className="text-sm">
            <p className="font-medium">Notes</p>
            <p className="whitespace-pre-wrap">{prescription.notes}</p>
          </div>
        )}

        <p className="pt-12 text-right text-sm">Doctor&apos;s signature</p>
      </div>
    </>
  );
}
