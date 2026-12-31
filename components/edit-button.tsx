import { Pencil } from "lucide-react";
import { Button } from "@/components/ui/button";

type Props = {
  name: string;
  onClick: () => void;
};

export function EditButton({ name, onClick }: Props) {
  return (
    <Button
      variant="ghost"
      size="icon-sm"
      aria-label={`Edit ${name}`}
      onClick={onClick}
    >
      <Pencil />
    </Button>
  );
}
