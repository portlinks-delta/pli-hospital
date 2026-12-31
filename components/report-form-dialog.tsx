"use client";

import { useState } from "react";
import { toast } from "sonner";
import { useData } from "@/components/data-provider";
import { FormDialog } from "@/components/form-dialog";
import { TextField } from "@/components/form-fields";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  deleteFile,
  prepareReportFile,
  REPORT_TYPES,
  saveFile,
} from "@/lib/files";
import { createId, getToday } from "@/lib/helpers";
import type { Patient, Report } from "@/lib/types";

type Props = {
  patient: Patient;
  report: Report | null; // null means upload new
  onClose: () => void;
};

export function ReportFormDialog({ patient, report, onClose }: Props) {
  const { addItem, updateItem } = useData();
  const [title, setTitle] = useState(report?.title ?? "");
  const [date, setDate] = useState(report?.date ?? getToday());
  const [file, setFile] = useState<File | null>(null);

  async function uploadReport(newFile: File) {
    const id = createId();

    try {
      const { dataUrl, fileName, fileType } = await prepareReportFile(newFile);
      if (!saveFile(id, dataUrl)) {
        toast.error("Not saved. The browser storage is full, delete some reports first.");
        return false;
      }

      const isSaved = addItem("reports", {
        id,
        hospitalId: patient.hospitalId,
        patientId: patient.id,
        title,
        date,
        fileName,
        fileType,
      });
      if (!isSaved) deleteFile(id);
      return isSaved;
    } catch (error) {
      toast.error((error as Error).message);
      return false;
    }
  }

  async function handleSave() {
    let isSaved = false;
    if (report) isSaved = updateItem("reports", { ...report, title, date });
    else if (file) isSaved = await uploadReport(file);

    if (isSaved) toast.success("Report saved");
    return isSaved;
  }

  return (
    <FormDialog
      title={report ? "Edit report" : "Upload report"}
      onClose={onClose}
      onSave={handleSave}
    >
      <TextField
        label="Title"
        value={title}
        onChange={setTitle}
        placeholder="e.g. Blood test"
        required
      />
      <TextField
        label="Date"
        type="date"
        value={date}
        onChange={setDate}
        required
      />
      {!report && (
        <div className="grid gap-1.5 sm:col-span-2">
          <Label htmlFor="report-file">
            File<span className="text-destructive">*</span>
          </Label>
          <Input
            id="report-file"
            type="file"
            accept={REPORT_TYPES}
            onChange={(e) => setFile(e.target.files?.[0] ?? null)}
            required
          />
          <p className="text-xs text-muted-foreground">
            JPG, PNG, WEBP or PDF. PDF up to 500 KB.
          </p>
        </div>
      )}
    </FormDialog>
  );
}
