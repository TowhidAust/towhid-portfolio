import { ArrowUpRightIcon } from "lucide-react";
import { GitHubIcon } from "@/components/ui/brand-icons";
import type { Project } from "@/types";

const linkClass =
  "relative z-10 inline-flex min-h-10 items-center gap-1.5 text-sm font-medium underline-offset-4 hover:underline";

/** Renders nothing unless a real URL has been provided. */
export function ProjectLinks({ title, liveUrl, repoUrl }: Project) {
  if (!liveUrl && !repoUrl) return null;
  return (
    <div className="flex flex-wrap gap-x-5">
      {liveUrl && (
        <a
          href={liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={linkClass}
        >
          <ArrowUpRightIcon aria-hidden className="size-4" />
          Live demo<span className="sr-only"> of {title}</span>
        </a>
      )}
      {repoUrl && (
        <a
          href={repoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={linkClass}
        >
          <GitHubIcon className="size-4" />
          Source<span className="sr-only"> of {title}</span>
        </a>
      )}
    </div>
  );
}
