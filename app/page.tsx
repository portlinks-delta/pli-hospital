"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useData } from "@/components/data-provider";
import { HeartbeatLine } from "@/components/heartbeat-line";
import { HospitalIllustration } from "@/components/hospital-illustration";
import { Logo } from "@/components/logo";
import { PatientSelect } from "@/components/patient-select";
import { Button } from "@/components/ui/button";

export default function WelcomePage() {
  const { data, customerId } = useData();
  const hasCustomer = data.patients.some((p) => p.id === customerId);

  return (
    <main className="relative flex min-h-svh flex-col overflow-hidden bg-emerald-950 text-white">
      <HeartbeatLine className="absolute inset-x-0 bottom-6 h-32 w-full text-emerald-800" />

      <div className="relative mx-auto w-full max-w-6xl px-4 py-6 md:px-6">
        <Logo />
      </div>

      <div className="relative mx-auto grid w-full max-w-6xl flex-1 items-center gap-10 px-4 pb-16 md:px-6 lg:grid-cols-2">
        <div className="space-y-8">
          <div className="space-y-4">
            <h1 className="font-heading text-4xl font-semibold tracking-tight text-balance sm:text-5xl lg:text-6xl">
              Every hospital you run, in one place
            </h1>
            <p className="max-w-md text-lg text-emerald-100">
              Admins manage the hospitals. Customers see their own
              prescriptions, reports and appointments.
            </p>
          </div>

          <div className="grid max-w-lg gap-4 sm:grid-cols-2">
            <section className="flex flex-col justify-between gap-4 rounded-2xl bg-white p-5 text-foreground">
              <div>
                <h2 className="font-heading text-lg font-semibold">Admin</h2>
                <p className="text-sm text-muted-foreground">
                  Hospitals, doctors, patients and pharmacy.
                </p>
              </div>
              <Button asChild className="h-10 rounded-full">
                <Link href="/organizations">
                  Open admin <ArrowRight />
                </Link>
              </Button>
            </section>

            <section className="flex flex-col justify-between gap-4 rounded-2xl bg-white p-5 text-foreground">
              <div className="space-y-3">
                <h2 className="font-heading text-lg font-semibold">Customer</h2>
                <PatientSelect />
              </div>
              {hasCustomer ? (
                <Button asChild className="h-10 rounded-full">
                  <Link href="/customer">
                    Open my health <ArrowRight />
                  </Link>
                </Button>
              ) : (
                <Button className="h-10 rounded-full" disabled>
                  Open my health <ArrowRight />
                </Button>
              )}
            </section>
          </div>
        </div>

        <HospitalIllustration className="mx-auto w-full max-w-lg" />
      </div>
    </main>
  );
}
