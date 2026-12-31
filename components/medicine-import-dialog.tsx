"use client";

import { useState } from "react";
import { Download } from "lucide-react";
import { toast } from "sonner";
import { useData } from "@/components/data-provider";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { type MedicineRow, readMedicineCsv, SAMPLE_CSV } from "@/lib/csv";
import { downloadFile } from "@/lib/files";
import { createId, formatDate, formatPrice } from "@/lib/helpers";
import type { Medicine } from "@/lib/types";

type Props = {
  hospitalId: string;
  medicines: Medicine[];
  onClose: () => void;
};

// Two medicines are the same when name, type and strength match
function getMedicineKey(medicine: MedicineRow) {
  return [medicine.name, medicine.type, medicine.strength]
    .join("|")
    .toLowerCase();
}

export function MedicineImportDialog({
  hospitalId,
  medicines,
  onClose,
}: Props) {
  const { saveMany } = useData();
  const [rows, setRows] = useState<MedicineRow[]>([]);
  const [errors, setErrors] = useState<string[]>([]);

  async function handleFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    const result = readMedicineCsv(await file.text());
    setRows(result.rows);
    setErrors(
      result.rows.length === 0 && result.errors.length === 0
        ? ["This file has no medicines"]
        : result.errors
    );
  }

  function handleImport() {
    // If the file has the same medicine twice, the last row is used
    const imported = new Map<string, Medicine>();
    for (const row of rows) {
      const key = getMedicineKey(row);
      const existing = medicines.find((m) => getMedicineKey(m) === key);
      imported.set(key, { id: existing?.id ?? createId(), hospitalId, ...row });
    }

    if (saveMany("medicines", [...imported.values()])) {
      toast.success(`Medicines imported: ${imported.size}`);
      onClose();
    }
  }

  return (
    <Dialog open onOpenChange={onClose}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>Import medicines</DialogTitle>
          <DialogDescription>
            Choose a CSV file. A medicine that is already in the list gets
            updated.
          </DialogDescription>
        </DialogHeader>

        <div className="flex flex-wrap gap-2">
          <Input
            type="file"
            accept=".csv,text/csv"
            aria-label="CSV file"
            className="max-w-xs"
            onChange={handleFile}
          />
          <Button
            variant="outline"
            onClick={() =>
              downloadFile(
                "data:text/csv;charset=utf-8," + encodeURIComponent(SAMPLE_CSV),
                "medicines-sample.csv"
              )
            }
          >
            <Download /> Sample file
          </Button>
        </div>

        {errors.length > 0 && (
          <div className="rounded-lg bg-red-50 p-3 text-red-900">
            <p className="font-medium">These rows will not be imported</p>
            <ul className="mt-1 max-h-32 overflow-y-auto">
              {errors.map((error) => (
                <li key={error}>{error}</li>
              ))}
            </ul>
          </div>
        )}

        {rows.length > 0 && (
          <div className="max-h-64 min-w-0 overflow-auto rounded-lg border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Strength</TableHead>
                  <TableHead>Price</TableHead>
                  <TableHead>Stock</TableHead>
                  <TableHead>Expiry</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {rows.map((row, index) => (
                  <TableRow key={index}>
                    <TableCell>{row.name}</TableCell>
                    <TableCell>{row.type}</TableCell>
                    <TableCell>{row.strength}</TableCell>
                    <TableCell>{formatPrice(row.price)}</TableCell>
                    <TableCell>{row.stock}</TableCell>
                    <TableCell>{formatDate(row.expiryDate)}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        )}

        <DialogFooter>
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button onClick={handleImport} disabled={rows.length === 0}>
            Import {rows.length > 0 && rows.length}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
