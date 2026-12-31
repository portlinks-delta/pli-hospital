import { StatusBadge } from "@/components/status-badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { formatDate } from "@/lib/helpers";
import type { Appointment, Doctor, Patient } from "@/lib/types";

type Props = {
  appointments: Appointment[];
  doctors: Doctor[];
  patients?: Patient[]; // shows the patient column when given
  actions?: (appointment: Appointment) => React.ReactNode;
};

export function AppointmentTable({
  appointments,
  doctors,
  patients,
  actions,
}: Props) {
  return (
    <div className="overflow-hidden rounded-2xl border shadow-sm">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Date</TableHead>
            <TableHead>Time</TableHead>
            {patients && <TableHead>Patient</TableHead>}
            <TableHead>Doctor</TableHead>
            <TableHead>Reason</TableHead>
            <TableHead>Status</TableHead>
            {actions && <TableHead className="text-right">Actions</TableHead>}
          </TableRow>
        </TableHeader>
        <TableBody>
          {appointments.map((appointment) => (
            <TableRow key={appointment.id}>
              <TableCell>{formatDate(appointment.date)}</TableCell>
              <TableCell>{appointment.time}</TableCell>
              {patients && (
                <TableCell className="font-medium">
                  {patients.find((p) => p.id === appointment.patientId)?.name}
                </TableCell>
              )}
              <TableCell>
                {doctors.find((d) => d.id === appointment.doctorId)?.name}
              </TableCell>
              <TableCell className="max-w-60 truncate">
                {appointment.reason}
              </TableCell>
              <TableCell>
                <StatusBadge status={appointment.status} />
              </TableCell>
              {actions && (
                <TableCell className="text-right">
                  {actions(appointment)}
                </TableCell>
              )}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
