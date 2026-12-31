import { getCurrentTime, getToday, getWeekday } from "./helpers";
import type { Appointment, Doctor } from "./types";

const SLOT_MINUTES = 30;

function toMinutes(time: string) {
  const [hours, minutes] = time.split(":").map(Number);
  return hours * 60 + minutes;
}

function toTime(total: number) {
  const hours = String(Math.floor(total / 60)).padStart(2, "0");
  const minutes = String(total % 60).padStart(2, "0");
  return `${hours}:${minutes}`;
}

// Free times of a doctor on a date.
// "current" is the appointment being edited, so it can keep its own time.
export function getFreeSlots(
  doctor: Doctor,
  date: string,
  appointments: Appointment[],
  current: Appointment | null
) {
  const bookedTimes = appointments
    .filter(
      (a) =>
        a.id !== current?.id &&
        a.doctorId === doctor.id &&
        a.date === date &&
        (a.status === "Pending" || a.status === "Accepted")
    )
    .map((a) => a.time);

  const slots: string[] = [];
  const timing = doctor.timings.find((t) => t.day === getWeekday(date));
  const today = getToday();

  if (timing?.isOpen && date >= today) {
    const start = toMinutes(timing.from);
    let end = toMinutes(timing.to);
    if (end <= start) end = 24 * 60; // the shift passes midnight

    for (let m = start; m + SLOT_MINUTES <= end; m += SLOT_MINUTES) {
      const isPast = date === today && toTime(m) <= getCurrentTime();
      if (!isPast) slots.push(toTime(m));
    }
  }

  if (current && current.doctorId === doctor.id && current.date === date) {
    slots.push(current.time);
  }

  return [...new Set(slots)]
    .filter((slot) => !bookedTimes.includes(slot))
    .sort();
}

export function isUpcoming(appointment: Appointment) {
  const isActive =
    appointment.status === "Pending" || appointment.status === "Accepted";
  const now = `${getToday()} ${getCurrentTime()}`;
  return isActive && `${appointment.date} ${appointment.time}` >= now;
}

export function sortByDateTime(appointments: Appointment[]) {
  return [...appointments].sort((a, b) =>
    `${a.date} ${a.time}`.localeCompare(`${b.date} ${b.time}`)
  );
}
