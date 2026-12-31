"use client";

import { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  ArrowRight,
  Clock,
  Cross,
  MapPin,
  Phone,
  Pill,
  Plus,
} from "lucide-react";
import { AddCard } from "@/components/add-card";
import { useData } from "@/components/data-provider";
import { DeleteDialog } from "@/components/delete-dialog";
import { EditButton } from "@/components/edit-button";
import { HospitalFormDialog } from "@/components/hospital-form-dialog";
import { NotFoundMessage } from "@/components/not-found-message";
import { PageHeader } from "@/components/page-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { getTodayStatus } from "@/lib/helpers";
import type { Hospital } from "@/lib/types";

export default function HospitalsPage() {
  const { orgId } = useParams<{ orgId: string }>();
  const { data, deleteHospital } = useData();
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [selected, setSelected] = useState<Hospital | null>(null);

  const organization = data.organizations.find((o) => o.id === orgId);
  const hospitals = data.hospitals.filter((h) => h.organizationId === orgId);

  function openForm(hospital: Hospital | null) {
    setSelected(hospital);
    setIsFormOpen(true);
  }

  if (!organization) {
    return <NotFoundMessage name="Organization" backUrl="/organizations" />;
  }

  return (
    <>
      <PageHeader
        title={organization.name}
        description="Hospitals under this organization."
      >
        <Button onClick={() => openForm(null)}>
          <Plus /> Add hospital
        </Button>
      </PageHeader>

      <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
        {hospitals.map((hospital) => (
          <article
            key={hospital.id}
            className="flex flex-col overflow-hidden rounded-2xl border bg-card shadow-sm transition-shadow hover:shadow-lg"
          >
            <div className="relative flex h-28 items-end justify-between overflow-hidden bg-emerald-100 p-4">
              {hospital.photo ? (
                <img
                  src={hospital.photo}
                  alt=""
                  className="absolute inset-0 size-full object-cover"
                />
              ) : (
                <Cross className="absolute -top-6 -right-4 size-36 fill-emerald-200 text-emerald-200" />
              )}
              <Badge className="relative bg-white text-emerald-900">
                {hospital.city}
              </Badge>
              {hospital.hasPharmacy && (
                <Badge className="relative">
                  <Pill /> Pharmacy
                </Badge>
              )}
            </div>

            <div className="flex flex-1 flex-col p-5">
              <h3 className="font-heading text-lg font-semibold wrap-break-word">
                {hospital.name}
              </h3>
              <div className="mt-3 mb-5 flex-1 space-y-2 text-sm text-muted-foreground">
                <p className="flex items-center gap-2">
                  <Clock className="size-4 shrink-0 text-primary" />
                  {getTodayStatus(hospital.timings)}
                </p>
                <p className="flex items-center gap-2">
                  <Phone className="size-4 shrink-0 text-primary" />
                  {hospital.phone}
                </p>
                {hospital.address && (
                  <p className="flex items-center gap-2">
                    <MapPin className="size-4 shrink-0 text-primary" />
                    {hospital.address}
                  </p>
                )}
              </div>
              <div className="flex items-center gap-1">
                <Button asChild className="mr-auto h-9 rounded-full px-4">
                  <Link
                    href={`/organizations/${orgId}/hospitals/${hospital.id}`}
                  >
                    Open hospital <ArrowRight />
                  </Link>
                </Button>
                <EditButton
                  name={hospital.name}
                  onClick={() => openForm(hospital)}
                />
                <DeleteDialog
                  name={hospital.name}
                  description="All its doctors, patients, medicines and other records will also be deleted."
                  onDelete={() => deleteHospital(hospital.id)}
                />
              </div>
            </div>
          </article>
        ))}

        <AddCard
          title="New hospital"
          description="Add a hospital to this organization."
          onClick={() => openForm(null)}
        />
      </div>

      {isFormOpen && (
        <HospitalFormDialog
          organizationId={orgId}
          hospital={selected}
          onClose={() => setIsFormOpen(false)}
        />
      )}
    </>
  );
}
