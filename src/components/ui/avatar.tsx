import Image from "next/image";
import { profile } from "@/data/profile";
import { cn } from "@/lib/utils";

/** Shows the profile photo, or a monogram until one is added. */
export function Avatar({ className }: { className?: string }) {
  const classes = cn("size-14 shrink-0 rounded-xl", className);
  if (profile.photo) {
    return (
      <Image
        src={profile.photo}
        alt={`Portrait of ${profile.name}`}
        width={160}
        height={160}
        className={cn(classes, "object-cover")}
        preload
      />
    );
  }
  return (
    <div
      aria-hidden
      className={cn(
        classes,
        "grid place-items-center border bg-card font-heading text-2xl font-semibold text-primary",
      )}
    >
      {profile.name.charAt(0)}
    </div>
  );
}
