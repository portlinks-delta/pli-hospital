import { Badge } from "@/components/ui/badge";
import type { AppointmentStatus } from "@/lib/types";

const colors: Record<AppointmentStatus, string> = {
  Pending: "bg-amber-100 text-amber-900",
  Accepted: "bg-emerald-100 text-emerald-900",
  Rejected: "bg-red-100 text-red-900",
  Cancelled: "bg-zinc-100 text-zinc-700",
};

export function StatusBadge({ status }: { status: AppointmentStatus }) {
  return <Badge className={colors[status]}>{status}</Badge>;
}
