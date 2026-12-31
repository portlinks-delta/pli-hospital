"use client";

import { useParams } from "next/navigation";
import {
  Building2,
  CalendarDays,
  ClipboardList,
  Clock,
  HeartPulse,
  Hospital,
  LayoutDashboard,
  Pill,
  Stethoscope,
  Users,
} from "lucide-react";
import { useData } from "@/components/data-provider";
import { SidebarLinks, type SidebarLink } from "@/components/sidebar-links";

// Shows more links as you open an organization and then a hospital
export function AdminSidebar() {
  const { orgId, hospitalId } = useParams<{
    orgId?: string;
    hospitalId?: string;
  }>();
  const { data } = useData();

  const organization = data.organizations.find((o) => o.id === orgId);
  const hospital = data.hospitals.find(
    (h) => h.id === hospitalId && h.organizationId === orgId
  );

  const orgUrl = `/organizations/${orgId}`;
  const hospitalUrl = `${orgUrl}/hospitals/${hospitalId}`;

  const pendingCount = data.appointments.filter(
    (a) => a.hospitalId === hospitalId && a.status === "Pending"
  ).length;

  const hospitalLinks: SidebarLink[] = [
    { title: "Overview", url: hospitalUrl, icon: LayoutDashboard, exact: true },
    {
      title: "Appointments",
      url: `${hospitalUrl}/appointments`,
      icon: CalendarDays,
      count: pendingCount,
    },
    { title: "Doctors", url: `${hospitalUrl}/doctors`, icon: Stethoscope },
    { title: "Patients", url: `${hospitalUrl}/patients`, icon: Users },
    {
      title: "Prescriptions",
      url: `${hospitalUrl}/prescriptions`,
      icon: ClipboardList,
    },
    { title: "Services", url: `${hospitalUrl}/services`, icon: HeartPulse },
    { title: "Timings", url: `${hospitalUrl}/timings`, icon: Clock },
  ];

  if (hospital?.hasPharmacy) {
    hospitalLinks.push({
      title: "Pharmacy",
      url: `${hospitalUrl}/pharmacy`,
      icon: Pill,
    });
  }

  return (
    <>
      <SidebarLinks
        label="Admin"
        links={[
          {
            title: "Organizations",
            url: "/organizations",
            icon: Building2,
            exact: true,
          },
        ]}
      />
      {organization && (
        <SidebarLinks
          label={organization.name}
          links={[
            { title: "Hospitals", url: orgUrl, icon: Hospital, exact: true },
          ]}
        />
      )}
      {hospital && <SidebarLinks label={hospital.name} links={hospitalLinks} />}
    </>
  );
}
