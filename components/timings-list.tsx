import type { Timing } from "@/lib/types";

// Read only weekly timings
export function TimingsList({ timings }: { timings: Timing[] }) {
  return (
    <ul className="divide-y text-sm">
      {timings.map((timing) => (
        <li key={timing.day} className="flex justify-between py-2">
          <span>{timing.day}</span>
          <span className="text-muted-foreground">
            {timing.isOpen ? `${timing.from} to ${timing.to}` : "Closed"}
          </span>
        </li>
      ))}
    </ul>
  );
}
