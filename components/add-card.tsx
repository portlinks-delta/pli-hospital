import { Plus } from "lucide-react";

type Props = {
  title: string;
  description: string;
  onClick: () => void;
};

// Dashed card at the end of a card list
export function AddCard({ title, description, onClick }: Props) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex min-h-56 flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-emerald-200 p-6 text-center transition-colors hover:border-primary hover:bg-emerald-50"
    >
      <span className="flex size-11 items-center justify-center rounded-full bg-emerald-100 text-primary">
        <Plus className="size-5" />
      </span>
      <span className="font-heading font-semibold">{title}</span>
      <span className="text-sm text-muted-foreground">{description}</span>
    </button>
  );
}
