"use client";

import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

export function FilterButton({
  active,
  className,
  ...props
}: ComponentProps<"button"> & { active: boolean }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      className={cn(
        "min-h-10 rounded-lg border px-3.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground",
        active &&
          "border-primary bg-primary text-primary-foreground hover:text-primary-foreground",
        className,
      )}
      {...props}
    />
  );
}
