"use client";

import { useState } from "react";
import { Download, Eye, FileText, ImageIcon } from "lucide-react";
import { toast } from "sonner";
import { EmptyState } from "@/components/empty-state";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { downloadFile, getFile } from "@/lib/files";
import { formatDate } from "@/lib/helpers";
import type { Report } from "@/lib/types";

type Props = {
  reports: Report[];
  actions?: (report: Report) => React.ReactNode;
};

export function ReportList({ reports, actions }: Props) {
  const [opened, setOpened] = useState<{ report: Report; url: string } | null>(
    null
  );

  // Newest first
  const sorted = [...reports].sort((a, b) => b.date.localeCompare(a.date));

  function handleView(report: Report) {
    const url = getFile(report.id);
    if (url) setOpened({ report, url });
    else toast.error("The file of this report is missing");
  }

  function handleDownload(report: Report) {
    const url = getFile(report.id);
    if (url) downloadFile(url, report.fileName);
    else toast.error("The file of this report is missing");
  }

  if (reports.length === 0) return <EmptyState title="No reports yet" />;

  return (
    <>
      <ul className="divide-y rounded-2xl border shadow-sm">
        {sorted.map((report) => (
          <li key={report.id} className="flex items-center gap-3 p-4">
            {report.fileType === "application/pdf" ? (
              <FileText className="size-5 shrink-0 text-primary" />
            ) : (
              <ImageIcon className="size-5 shrink-0 text-primary" />
            )}
            <div className="min-w-0 flex-1">
              <p className="truncate font-medium">{report.title}</p>
              <p className="truncate text-xs text-muted-foreground">
                {formatDate(report.date)} | {report.fileName}
              </p>
            </div>
            <div className="flex shrink-0">
              <Button
                variant="ghost"
                size="icon-sm"
                aria-label={`View ${report.title}`}
                onClick={() => handleView(report)}
              >
                <Eye />
              </Button>
              <Button
                variant="ghost"
                size="icon-sm"
                aria-label={`Download ${report.title}`}
                onClick={() => handleDownload(report)}
              >
                <Download />
              </Button>
              {actions?.(report)}
            </div>
          </li>
        ))}
      </ul>

      {opened && (
        <Dialog open onOpenChange={() => setOpened(null)}>
          <DialogContent
            className="max-h-[90vh] overflow-y-auto sm:max-w-3xl"
            aria-describedby={undefined}
          >
            <DialogHeader>
              <DialogTitle>{opened.report.title}</DialogTitle>
            </DialogHeader>
            {opened.report.fileType === "application/pdf" ? (
              <iframe
                src={opened.url}
                title={opened.report.title}
                className="h-[70vh] w-full rounded-lg border"
              />
            ) : (
              <img
                src={opened.url}
                alt={opened.report.title}
                className="mx-auto rounded-lg"
              />
            )}
          </DialogContent>
        </Dialog>
      )}
    </>
  );
}
