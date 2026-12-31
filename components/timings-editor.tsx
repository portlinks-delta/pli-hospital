import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import type { Timing } from "@/lib/types";

type Props = {
  timings: Timing[];
  onChange: (timings: Timing[]) => void;
};

export function TimingsEditor({ timings, onChange }: Props) {
  function updateDay(day: string, changes: Partial<Timing>) {
    onChange(timings.map((t) => (t.day === day ? { ...t, ...changes } : t)));
  }

  return (
    <div className="divide-y rounded-lg border">
      {timings.map((timing) => (
        <div
          key={timing.day}
          className="flex min-h-12 flex-wrap items-center gap-3 px-3 py-2"
        >
          <Switch
            checked={timing.isOpen}
            onCheckedChange={(isOpen) => updateDay(timing.day, { isOpen })}
            aria-label={`${timing.day} open`}
          />
          <span className="w-24 text-sm">{timing.day}</span>
          {timing.isOpen ? (
            <div className="flex items-center gap-2">
              <Input
                type="time"
                className="w-32"
                value={timing.from}
                onChange={(e) => updateDay(timing.day, { from: e.target.value })}
                aria-label={`${timing.day} from`}
                required
              />
              <span className="text-sm text-muted-foreground">to</span>
              <Input
                type="time"
                className="w-32"
                value={timing.to}
                onChange={(e) => updateDay(timing.day, { to: e.target.value })}
                aria-label={`${timing.day} to`}
                required
              />
            </div>
          ) : (
            <span className="text-sm text-muted-foreground">Closed</span>
          )}
        </div>
      ))}
    </div>
  );
}
