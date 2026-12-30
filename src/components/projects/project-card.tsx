import { ArrowRightIcon } from "lucide-react";
import Link from "next/link";
import { ProjectCover } from "@/components/projects/project-cover";
import { ProjectLinks } from "@/components/projects/project-links";
import { TagList } from "@/components/ui/tag";
import type { Project } from "@/types";

export function ProjectCard({ project }: { project: Project }) {
  const { slug, title, category, description, role, technologies, cover } =
    project;
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border bg-card transition-colors hover:border-input">
      <ProjectCover cover={cover} className="aspect-[2/1] border-b" />
      <div className="flex flex-1 flex-col gap-4 p-5 sm:p-6">
        <div>
          <p className="text-sm text-muted-foreground">{category}</p>
          <h3 className="mt-1 text-2xl font-semibold tracking-tight">
            <Link
              href={`/projects/${slug}`}
              prefetch={true}
              className="after:absolute after:inset-0 after:rounded-2xl"
            >
              {title}
            </Link>
          </h3>
        </div>
        <p className="text-pretty text-muted-foreground">{description}</p>
        <p className="text-sm">
          <span className="text-muted-foreground">My role: </span>
          {role}
        </p>
        <TagList items={technologies} label={`${title} technologies`} />
        <div className="mt-auto flex flex-wrap items-center justify-between gap-x-5 pt-1">
          <span
            aria-hidden
            className="inline-flex items-center gap-1.5 text-sm font-medium text-primary"
          >
            View details
            <ArrowRightIcon className="size-4 transition-transform group-hover:translate-x-1" />
          </span>
          <ProjectLinks {...project} />
        </div>
      </div>
    </article>
  );
}
