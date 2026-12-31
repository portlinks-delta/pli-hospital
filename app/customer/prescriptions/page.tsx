"use client";

import { useCustomer } from "@/components/customer-provider";
import { EmptyState } from "@/components/empty-state";
import { PageHeader } from "@/components/page-header";
import { PrescriptionTable } from "@/components/prescription-table";

export default function CustomerPrescriptionsPage() {
  const { prescriptions, doctors } = useCustomer();

  return (
    <>
      <PageHeader
        title="My prescriptions"
        description="Open a prescription to see the medicines or print it."
      />
      {prescriptions.length === 0 ? (
        <EmptyState title="No prescriptions yet" />
      ) : (
        <PrescriptionTable
          prescriptions={prescriptions}
          doctors={doctors}
          baseUrl="/customer/prescriptions"
        />
      )}
    </>
  );
}
