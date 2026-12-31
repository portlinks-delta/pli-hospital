"use client";

import { useState } from "react";
import { TimingsEditor } from "@/components/timings-editor";
import { Button } from "@/components/ui/button";
import type { Timing } from "@/lib/types";

type Props = {
  savedTimings: Timing[];
  onSave: (timings: Timing[]) => void;
};

export function TimingsForm({ savedTimings, onSave }: Props) {
  const [timings, setTimings] = useState(savedTimings);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    onSave(timings);
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-2xl space-y-4">
      <TimingsEditor timings={timings} onChange={setTimings} />
      <Button type="submit">Save timings</Button>
    </form>
  );
}
