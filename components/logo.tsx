import Link from "next/link";
import { Cross } from "lucide-react";

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2.5">
      <span className="flex size-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">
        <Cross className="size-5 fill-current" />
      </span>
      <span className="font-heading text-lg font-semibold tracking-tight">
        PLI Hospital
      </span>
    </Link>
  );
}
