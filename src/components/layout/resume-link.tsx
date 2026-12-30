import { DownloadIcon } from "lucide-react";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { profile } from "@/data/profile";
import { cn } from "@/lib/utils";

type ResumeLinkProps = {
  label: string;
  variant?: "default" | "outline";
  className?: string;
};

/** Downloads the PDF once one is set, otherwise opens the printable resume. */
export function ResumeLink({
  label,
  variant = "outline",
  className,
}: ResumeLinkProps) {
  const classes = cn(buttonVariants({ variant }), "h-10 px-4", className);
  const content = (
    <>
      <DownloadIcon aria-hidden />
      {label}
    </>
  );
  return profile.resumePdf ? (
    <a href={profile.resumePdf} download className={classes}>
      {content}
    </a>
  ) : (
    <Link href="/resume" className={classes}>
      {content}
    </Link>
  );
}
