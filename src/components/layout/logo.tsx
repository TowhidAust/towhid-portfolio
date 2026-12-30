import Link from "next/link";
import { profile } from "@/data/profile";

/** The mark is a small request trace: three spans, one per layer. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 28 28" aria-hidden className={className}>
      <rect
        x="3"
        y="5"
        width="22"
        height="4.5"
        rx="1.5"
        className="fill-layer-frontend"
      />
      <rect
        x="9"
        y="11.75"
        width="13"
        height="4.5"
        rx="1.5"
        className="fill-layer-backend"
      />
      <rect
        x="12"
        y="18.5"
        width="7"
        height="4.5"
        rx="1.5"
        className="fill-layer-data"
      />
    </svg>
  );
}

export function Logo() {
  return (
    <Link
      href="/"
      className="flex items-center gap-2 font-heading text-lg font-semibold"
    >
      <LogoMark className="size-7" />
      {profile.name}
    </Link>
  );
}
