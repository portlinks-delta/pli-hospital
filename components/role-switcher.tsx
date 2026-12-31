"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { PatientSelect } from "@/components/patient-select";
import { cn } from "@/lib/utils";

const roles = [
  { title: "Admin", url: "/organizations" },
  { title: "Customer", url: "/customer" },
];

// Demo only: changes between the two sides without a login
export function RoleSwitcher() {
  const pathname = usePathname();
  const isCustomer = pathname.startsWith("/customer");

  return (
    <div className="space-y-2">
      <p className="text-xs text-sidebar-foreground/70">View as</p>
      <div className="grid grid-cols-2 gap-1 rounded-lg bg-sidebar-accent p-1">
        {roles.map((role) => {
          const isActive = pathname.startsWith(role.url);
          return (
            <Link
              key={role.url}
              href={role.url}
              aria-current={isActive ? "true" : undefined}
              className={cn(
                "rounded-md py-1.5 text-center text-sm font-medium",
                isActive
                  ? "bg-white text-emerald-950"
                  : "hover:bg-sidebar hover:text-white"
              )}
            >
              {role.title}
            </Link>
          );
        })}
      </div>
      {isCustomer && <PatientSelect className="border-sidebar-border" />}
    </div>
  );
}
