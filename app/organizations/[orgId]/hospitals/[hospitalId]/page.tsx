"use client";

import { useState } from "react";
import Link from "next/link";
import { Clock, MapPin, Pencil, Phone } from "lucide-react";
import { AppointmentTable } from "@/components/appointment-table";
import { EmptyState } from "@/components/empty-state";
import { HospitalFormDialog } from "@/components/hospital-form-dialog";
import { useHospital } from "@/components/hospital-provider";
import { Photo } from "@/components/photo";
import { PrescriptionTable } from "@/components/prescription-table";
import { Button } from "@/components/ui/button";
import { sortByDateTime } from "@/lib/appointments";
import { getTodayStatus } from "@/lib/helpers";

export default function HospitalOverviewPage() {
  const {
    hospital,
    baseUrl,
    doctors,
    patients,
    services,
    medicines,
    prescriptions,
    appointments,
  } = useHospital();
  const [isFormOpen, setIsFormOpen] = useState(false);

  const counts = [
    { title: "Appointments", value: appointments.length, url: "/appointments" },
    { title: "Doctors", value: doctors.length, url: "/doctors" },
    { title: "Patients", value: patients.length, url: "/patients" },
    {
      title: "Prescriptions",
      value: prescriptions.length,
      url: "/prescriptions",
    },
    { title: "Services", value: services.length, url: "/services" },
  ];

  if (hospital.hasPharmacy) {
    counts.push({
      title: "Medicines",
      value: medicines.length,
      url: "/pharmacy",
    });
  }

  const pendingAppointments = sortByDateTime(appointments).filter(
    (a) => a.status === "Pending"
  );
  const recentPrescriptions = [...prescriptions]
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 5);

  return (
    <>
      <section className="rounded-2xl bg-emerald-800 p-6 text-white md:p-8">
        <div className="flex flex-wrap items-center gap-5">
          <Photo
            src={hospital.photo}
            name={hospital.name}
            className="size-20 rounded-2xl text-3xl"
          />
          <div className="min-w-0 flex-1 basis-60 space-y-2">
            <h1 className="font-heading text-3xl font-semibold tracking-tight">
              {hospital.name}
            </h1>
            <div className="flex flex-wrap gap-x-5 gap-y-1 text-sm text-emerald-50">
              <span className="flex items-center gap-1.5">
                <MapPin className="size-4" />
                {[hospital.address, hospital.city].filter(Boolean).join(", ")}
              </span>
              <span className="flex items-center gap-1.5">
                <Phone className="size-4" /> {hospital.phone}
              </span>
              <span className="flex items-center gap-1.5">
                <Clock className="size-4" /> {getTodayStatus(hospital.timings)}
              </span>
            </div>
          </div>
          <Button
            className="bg-white text-emerald-950 hover:bg-emerald-100"
            onClick={() => setIsFormOpen(true)}
          >
            <Pencil /> Edit hospital
          </Button>
        </div>
      </section>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-6">
        {counts.map((item) => (
          <Link
            key={item.title}
            href={baseUrl + item.url}
            className="rounded-2xl border p-4 shadow-sm transition-colors hover:bg-emerald-50"
          >
            <p className="text-sm text-muted-foreground">{item.title}</p>
            <p className="font-heading text-3xl font-semibold text-primary">
              {item.value}
            </p>
          </Link>
        ))}
      </div>

      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="font-heading text-lg font-semibold">
            Waiting for your reply
          </h2>
          <Button asChild variant="outline" size="sm">
            <Link href={`${baseUrl}/appointments`}>All appointments</Link>
          </Button>
        </div>
        {pendingAppointments.length === 0 ? (
          <EmptyState title="No pending appointments" />
        ) : (
          <AppointmentTable
            appointments={pendingAppointments.slice(0, 5)}
            doctors={doctors}
            patients={patients}
          />
        )}
      </section>

      <section className="space-y-3">
        <h2 className="font-heading text-lg font-semibold">
          Recent prescriptions
        </h2>
        {recentPrescriptions.length === 0 ? (
          <EmptyState title="No prescriptions yet" />
        ) : (
          <PrescriptionTable
            prescriptions={recentPrescriptions}
            doctors={doctors}
            patients={patients}
            baseUrl={`${baseUrl}/prescriptions`}
          />
        )}
      </section>

      {isFormOpen && (
        <HospitalFormDialog
          organizationId={hospital.organizationId}
          hospital={hospital}
          onClose={() => setIsFormOpen(false)}
        />
      )}
    </>
  );
}
