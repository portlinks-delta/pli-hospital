"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Building2, Mail, MapPin, Phone, Plus } from "lucide-react";
import { AddCard } from "@/components/add-card";
import { useData } from "@/components/data-provider";
import { DeleteDialog } from "@/components/delete-dialog";
import { EditButton } from "@/components/edit-button";
import { OrganizationFormDialog } from "@/components/organization-form-dialog";
import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import type { Organization } from "@/lib/types";

export default function OrganizationsPage() {
  const { data, deleteOrganization } = useData();
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [selected, setSelected] = useState<Organization | null>(null);

  function openForm(organization: Organization | null) {
    setSelected(organization);
    setIsFormOpen(true);
  }

  return (
    <>
      <PageHeader
        title="Organizations"
        description="Select an organization to see its hospitals."
      >
        <Button onClick={() => openForm(null)}>
          <Plus /> Add organization
        </Button>
      </PageHeader>

      <div className="grid gap-6 lg:grid-cols-2">
        {data.organizations.map((organization) => {
          const hospitals = data.hospitals.filter(
            (h) => h.organizationId === organization.id
          );

          return (
            <article
              key={organization.id}
              className="flex flex-col rounded-2xl border bg-card p-6 shadow-sm transition-shadow hover:shadow-lg"
            >
              <div className="flex items-start gap-4">
                <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-emerald-100 text-primary">
                  <Building2 className="size-6" />
                </span>
                <div className="min-w-0 flex-1">
                  <h2 className="font-heading text-xl font-semibold wrap-break-word">
                    {organization.name}
                  </h2>
                  <p className="text-sm text-muted-foreground">
                    {hospitals.length === 0
                      ? "No hospitals yet"
                      : hospitals.map((h) => h.name).join(", ")}
                  </p>
                </div>
                <div className="flex shrink-0">
                  <EditButton
                    name={organization.name}
                    onClick={() => openForm(organization)}
                  />
                  <DeleteDialog
                    name={organization.name}
                    description="All its hospitals, doctors, patients and other records will also be deleted."
                    onDelete={() => deleteOrganization(organization.id)}
                  />
                </div>
              </div>

              <div className="my-6 flex-1 space-y-2 text-sm">
                <p className="flex items-center gap-2">
                  <Phone className="size-4 text-primary" />
                  {organization.phone}
                </p>
                {organization.email && (
                  <p className="flex items-center gap-2">
                    <Mail className="size-4 text-primary" />
                    {organization.email}
                  </p>
                )}
                {organization.address && (
                  <p className="flex items-center gap-2">
                    <MapPin className="size-4 text-primary" />
                    {organization.address}
                  </p>
                )}
              </div>

              <Button asChild className="h-10 rounded-full">
                <Link href={`/organizations/${organization.id}`}>
                  View hospitals <ArrowRight />
                </Link>
              </Button>
            </article>
          );
        })}

        <AddCard
          title="New organization"
          description="Create one, then add its hospitals."
          onClick={() => openForm(null)}
        />
      </div>

      {isFormOpen && (
        <OrganizationFormDialog
          organization={selected}
          onClose={() => setIsFormOpen(false)}
        />
      )}
    </>
  );
}
