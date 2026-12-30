import { XIcon } from "@/components/ui/brand-icons";
import { buttonVariants } from "@/components/ui/button";
import { CopyButton } from "@/components/ui/copy-button";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

export function ShareLinks({ title, path }: { title: string; path: string }) {
  const url = encodeURIComponent(new URL(path, siteConfig.url).href);
  const classes = cn(buttonVariants({ variant: "outline" }), "h-10 px-3.5");
  return (
    <div className="flex flex-wrap items-center gap-2">
      <a
        href={`https://x.com/intent/post?url=${url}&text=${encodeURIComponent(title)}`}
        target="_blank"
        rel="noopener noreferrer"
        className={classes}
      >
        <XIcon className="size-3.5" />
        Share on X
      </a>
      <a
        href={`https://www.linkedin.com/sharing/share-offsite/?url=${url}`}
        target="_blank"
        rel="noopener noreferrer"
        className={classes}
      >
        Share on LinkedIn
      </a>
      <CopyButton label="Copy link" />
    </div>
  );
}
