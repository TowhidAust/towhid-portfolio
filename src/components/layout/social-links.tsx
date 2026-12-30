import { GitHubIcon } from "@/components/ui/brand-icons";
import { Missing } from "@/components/ui/missing";
import { profile } from "@/data/profile";

const linkClass =
  "inline-flex min-h-10 items-center gap-2 text-sm font-medium underline-offset-4 hover:underline";

export function SocialLinks() {
  const { github, linkedin } = profile.links;
  return (
    <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
      <a
        href={github}
        target="_blank"
        rel="noopener noreferrer"
        className={linkClass}
      >
        <GitHubIcon className="size-4" />
        GitHub
      </a>
      {linkedin ? (
        <a
          href={linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className={linkClass}
        >
          LinkedIn
        </a>
      ) : (
        <Missing label="LinkedIn URL" />
      )}
    </div>
  );
}
