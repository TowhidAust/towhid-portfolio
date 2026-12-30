import { showPlaceholders } from "@/lib/placeholders";
import { cn } from "@/lib/utils";

/** Marks content that still has to be supplied. Development only. */
export function Missing({
  label,
  className,
}: {
  label: string;
  className?: string;
}) {
  if (!showPlaceholders) return null;
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md border border-dashed border-input px-2 py-0.5 text-sm text-muted-foreground",
        className,
      )}
    >
      [{label}]
    </span>
  );
}
