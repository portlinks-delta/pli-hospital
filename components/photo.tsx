import { cn } from "@/lib/utils";

type Props = {
  src?: string;
  name: string;
  className?: string;
};

// Round photo. Shows the first letter when there is no photo.
export function Photo({ src, name, className }: Props) {
  const style = cn("size-10 shrink-0 rounded-full", className);

  if (src) {
    return <img src={src} alt="" className={cn(style, "object-cover")} />;
  }

  return (
    <span
      className={cn(
        style,
        "flex items-center justify-center bg-emerald-100 font-heading font-semibold text-emerald-800"
      )}
      aria-hidden="true"
    >
      {name.replace(/^Dr\.?\s+/i, "").charAt(0).toUpperCase()}
    </span>
  );
}
