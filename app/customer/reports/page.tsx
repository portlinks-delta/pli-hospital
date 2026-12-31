"use client";

import { useCustomer } from "@/components/customer-provider";
import { PageHeader } from "@/components/page-header";
import { ReportList } from "@/components/report-list";

export default function CustomerReportsPage() {
  const { reports } = useCustomer();

  return (
    <>
      <PageHeader
        title="My reports"
        description="Reports uploaded by your hospital."
      />
      <ReportList reports={reports} />
    </>
  );
}
