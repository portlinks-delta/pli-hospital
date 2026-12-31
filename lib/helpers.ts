import type { Medicine, Timing } from "./types";

const DAYS = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

export const medicineTypes = [
  "Tablet",
  "Capsule",
  "Syrup",
  "Injection",
  "Cream",
  "Drops",
  "Other",
];

// Time plus a random part, so many ids can be created at once
export function createId() {
  return Date.now() + "-" + Math.random().toString(36).slice(2, 8);
}

// Open Monday to Saturday, closed on Sunday
export function getDefaultTimings(from = "09:00", to = "18:00"): Timing[] {
  return DAYS.map((day) => ({ day, isOpen: day !== "Sunday", from, to }));
}

// Today as YYYY-MM-DD in the user's own time zone
export function getToday() {
  return new Date().toLocaleDateString("en-CA");
}

// Current time as HH:MM
export function getCurrentTime() {
  return new Date().toTimeString().slice(0, 5);
}

export function getWeekday(date: string) {
  return new Date(date + "T00:00:00").toLocaleDateString("en-US", {
    weekday: "long",
  });
}

export function formatDate(date: string) {
  return new Date(date + "T00:00:00").toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export function formatPrice(price: number) {
  return "₹" + price.toLocaleString("en-IN");
}

export function getMedicineLabel(medicine: Medicine) {
  return `${medicine.name} ${medicine.strength} (${medicine.type})`;
}

// Used by the search box on every table
export function matchesSearch(search: string, values: string[]) {
  return values.join(" ").toLowerCase().includes(search.trim().toLowerCase());
}

export function getTodayStatus(timings: Timing[]) {
  const timing = timings.find((t) => t.day === getWeekday(getToday()));

  if (!timing?.isOpen) return "Closed today";
  return `Open today ${timing.from} to ${timing.to}`;
}
