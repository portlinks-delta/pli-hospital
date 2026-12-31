"use client";

import Link from "next/link";
import { CalendarPlus } from "lucide-react";
import { useCustomer } from "@/components/customer-provider";
import { EmptyState } from "@/components/empty-state";
import { HeartbeatLine } from "@/components/heartbeat-line";
import { PrescriptionTable } from "@/components/prescription-table";
import { ReportList } from "@/components/report-list";
import { StatusBadge } from "@/components/status-badge";
import { Button } from "@/components/ui/button";
import { isUpcoming, sortByDateTime } from "@/lib/appointments";
import { formatDate } from "@/lib/helpers";

export default function CustomerHomePage() {
  const { patient, hospital, prescriptions, reports, appointments, doctors } =
    useCustomer();

  const nextAppointment = sortByDateTime(appointments).find(isUpcoming);
  const doctor = doctors.find((d) => d.id === nextAppointment?.doctorId);

  const latestPrescriptions = [...prescriptions]
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 3);
  const latestReports = [...reports]
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 3);

  return (
    <>
      <section className="relative overflow-hidden rounded-2xl bg-emerald-800 p-6 text-white md:p-8">
        <HeartbeatLine className="absolute right-0 bottom-2 hidden h-20 w-1/2 text-emerald-700 xl:block" />
        <div className="relative space-y-2">
          <h1 className="font-heading text-3xl font-semibold tracking-tight">
            Hello, {patient.name}
          </h1>
          <p className="text-emerald-50">
            {hospital.name} | Blood group: {patient.bloodGroup}
          </p>
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="font-heading text-lg font-semibold">Next appointment</h2>
        {nextAppointment ? (
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border p-5 shadow-sm">
            <div>
              <p className="font-heading text-xl font-semibold">
                {formatDate(nextAppointment.date)} at {nextAppointment.time}
              </p>
              <p className="text-sm text-muted-foreground">
                {doctor?.name}, {doctor?.specialization}
              </p>
            </div>
            <StatusBadge status={nextAppointment.status} />
          </div>
        ) : (
          <EmptyState title="No upcoming appointment">
            <Button asChild>
              <Link href="/customer/appointments">
                <CalendarPlus /> Go to appointments
              </Link>
            </Button>
          </EmptyState>
        )}
      </section>

      <section className="space-y-3">
        <h2 className="font-heading text-lg font-semibold">
          Latest prescriptions
        </h2>
        {latestPrescriptions.length === 0 ? (
          <EmptyState title="No prescriptions yet" />
        ) : (
          <PrescriptionTable
            prescriptions={latestPrescriptions}
            doctors={doctors}
            baseUrl="/customer/prescriptions"
          />
        )}
      </section>

      <section className="space-y-3">
        <h2 className="font-heading text-lg font-semibold">Latest reports</h2>
        <ReportList reports={latestReports} />
      </section>
    </>
  );
}
