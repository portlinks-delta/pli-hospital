"use client";

import {
  CalendarDays,
  ClipboardList,
  FileText,
  Hospital,
  House,
} from "lucide-react";
import { SidebarLinks } from "@/components/sidebar-links";

const links = [
  { title: "Home", url: "/customer", icon: House, exact: true },
  {
    title: "Appointments",
    url: "/customer/appointments",
    icon: CalendarDays,
  },
  {
    title: "Prescriptions",
    url: "/customer/prescriptions",
    icon: ClipboardList,
  },
  { title: "Reports", url: "/customer/reports", icon: FileText },
  { title: "My hospital", url: "/customer/hospital", icon: Hospital },
];

export function CustomerSidebar() {
  return <SidebarLinks label="My health" links={links} />;
}
