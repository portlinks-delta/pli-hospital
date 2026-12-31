"use client";

import { useId } from "react";
import { toast } from "sonner";
import { Photo } from "@/components/photo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { IMAGE_TYPES, shrinkImage } from "@/lib/files";

type Props = {
  name: string;
  value?: string;
  maxSize: number;
  onChange: (photo: string | undefined) => void;
};

export function PhotoField({ name, value, maxSize, onChange }: Props) {
  const id = useId();

  async function handleFile(e: React.ChangeEvent<HTMLInputElement>) {
    const input = e.target;
    const file = input.files?.[0];
    if (!file) return;

    try {
      onChange(await shrinkImage(file, maxSize));
    } catch (error) {
      toast.error((error as Error).message);
    }
    input.value = ""; // so the same file can be chosen again
  }

  return (
    <div className="flex items-end gap-4 sm:col-span-2">
      <Photo src={value} name={name} className="size-16 rounded-xl text-xl" />
      <div className="grid flex-1 gap-1.5">
        <Label htmlFor={id}>Photo</Label>
        <Input id={id} type="file" accept={IMAGE_TYPES} onChange={handleFile} />
      </div>
      {value && (
        <Button
          type="button"
          variant="outline"
          onClick={() => onChange(undefined)}
        >
          Remove
        </Button>
      )}
    </div>
  );
}
