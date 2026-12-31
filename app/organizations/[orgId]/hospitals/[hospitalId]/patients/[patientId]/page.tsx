"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import { Pencil, Upload } from "lucide-react";
import { toast } from "sonner";
import { AppointmentTable } from "@/components/appointment-table";
import { useData } from "@/components/data-provider";
import { DeleteDialog } from "@/components/delete-dialog";
import { EditButton } from "@/components/edit-button";
import { EmptyState } from "@/components/empty-state";
import { useHospital } from "@/components/hospital-provider";
import { NotFoundMessage } from "@/components/not-found-message";
import { PageHeader } from "@/components/page-header";
import { PatientFormDialog } from "@/components/patient-form-dialog";
import { PrescriptionTable } from "@/components/prescription-table";
import { ReportFormDialog } from "@/components/report-form-dialog";
import { ReportList } from "@/components/report-list";
import { Button } from "@/components/ui/button";
import { sortByDateTime } from "@/lib/appointments";
import { deleteFile } from "@/lib/files";
import type { Report } from "@/lib/types";

export default function PatientPage() {
  const { patientId } = useParams<{ patientId: string }>();
  const { deleteItem } = useData();
  const {
    hospital,
    baseUrl,
    patients,
    doctors,
    prescriptions,
    appointments,
    reports,
  } = useHospital();
  const [isPatientFormOpen, setIsPatientFormOpen] = useState(false);
  const [isReportFormOpen, setIsReportFormOpen] = useState(false);
  const [selectedReport, setSelectedReport] = useState<Report | null>(null);

  const patient = patients.find((p) => p.id === patientId);

  if (!patient) {
    return <NotFoundMessage name="Patient" backUrl={`${baseUrl}/patients`} />;
  }

  const patientPrescriptions = prescriptions.filter(
    (p) => p.patientId === patientId
  );
  const patientAppointments = appointments.filter(
    (a) => a.patientId === patientId
  );

  const details = [
    { label: "Age", value: patient.age },
    { label: "Gender", value: patient.gender },
    { label: "Blood group", value: patient.bloodGroup },
    { label: "Phone", value: patient.phone },
    { label: "Address", value: patient.address || "-" },
  ];

  function openReportForm(report: Report | null) {
    setSelectedReport(report);
    setIsReportFormOpen(true);
  }

  function handleDeleteReport(report: Report) {
    if (deleteItem("reports", report.id)) {
      deleteFile(report.id);
      toast.success("Report deleted");
    }
  }

  return (
    <>
      <PageHeader title={patient.name} description="Patient details">
        <Button variant="outline" onClick={() => setIsPatientFormOpen(true)}>
          <Pencil /> Edit patient
        </Button>
      </PageHeader>

      <dl className="grid grid-cols-2 gap-4 rounded-2xl border p-5 text-sm shadow-sm sm:grid-cols-3 lg:grid-cols-5">
        {details.map((detail) => (
          <div key={detail.label}>
            <dt className="text-muted-foreground">{detail.label}</dt>
            <dd className="font-medium">{detail.value}</dd>
          </div>
        ))}
      </dl>

      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="font-heading text-lg font-semibold">Reports</h2>
          <Button onClick={() => openReportForm(null)}>
            <Upload /> Upload report
          </Button>
        </div>
        <ReportList
          reports={reports.filter((r) => r.patientId === patientId)}
          actions={(report) => (
            <>
              <EditButton
                name={report.title}
                onClick={() => openReportForm(report)}
              />
              <DeleteDialog
                name={report.title}
                onDelete={() => handleDeleteReport(report)}
              />
            </>
          )}
        />
      </section>

      <section className="space-y-3">
        <h2 className="font-heading text-lg font-semibold">Prescriptions</h2>
        {patientPrescriptions.length === 0 ? (
          <EmptyState title="No prescriptions yet" />
        ) : (
          <PrescriptionTable
            prescriptions={patientPrescriptions}
            doctors={doctors}
            baseUrl={`${baseUrl}/prescriptions`}
          />
        )}
      </section>

      <section className="space-y-3">
        <h2 className="font-heading text-lg font-semibold">Appointments</h2>
        {patientAppointments.length === 0 ? (
          <EmptyState title="No appointments yet" />
        ) : (
          <AppointmentTable
            appointments={sortByDateTime(patientAppointments)}
            doctors={doctors}
          />
        )}
      </section>

      {isPatientFormOpen && (
        <PatientFormDialog
          hospitalId={hospital.id}
          patient={patient}
          onClose={() => setIsPatientFormOpen(false)}
        />
      )}
      {isReportFormOpen && (
        <ReportFormDialog
          patient={patient}
          report={selectedReport}
          onClose={() => setIsReportFormOpen(false)}
        />
      )}
    </>
  );
}
