import { ArrowLeftIcon } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { ArchitectureDiagram } from "@/components/architecture/architecture-diagram";
import { ProjectCover } from "@/components/projects/project-cover";
import { ProjectLinks } from "@/components/projects/project-links";
import { Container } from "@/components/ui/container";
import { Missing } from "@/components/ui/missing";
import { TagList } from "@/components/ui/tag";
import { caseStudySections, getProject, projects } from "@/data/projects";
import { pageMetadata } from "@/lib/metadata";
import { showPlaceholders } from "@/lib/placeholders";

/** Every known slug is prerendered. next.config.ts sends unknown ones to the 404 page. */
export const instant = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const project = getProject((await params).slug);
  if (!project) return {};
  return pageMetadata({
    title: project.title,
    description: project.description,
    path: `/projects/${project.slug}`,
  });
}

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h2 className="mb-4 text-2xl font-semibold tracking-tight">{title}</h2>
      {children}
    </section>
  );
}

export default async function ProjectPage({
  params,
}: PageProps<"/projects/[slug]">) {
  const project = getProject((await params).slug);
  if (!project) notFound();

  const index = projects.indexOf(project);
  const next = projects[(index + 1) % projects.length];

  return (
    <article>
      <header className="border-b">
        <Container className="grid items-center gap-10 py-12 sm:py-16 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <Link
              href="/projects"
              className="inline-flex min-h-10 items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
            >
              <ArrowLeftIcon aria-hidden className="size-4" />
              All projects
            </Link>
            <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
              {project.title}
            </h1>
            <p className="mt-2 text-lg text-primary">{project.category}</p>
            <p className="mt-5 max-w-xl text-lg text-pretty text-muted-foreground">
              {project.description}
            </p>
            <div className="mt-4">
              <ProjectLinks {...project} />
            </div>
          </div>
          <ProjectCover
            cover={project.cover}
            className="aspect-[2/1] rounded-2xl border"
          />
        </Container>
      </header>
      <Container className="grid gap-12 py-14 sm:py-20 lg:grid-cols-[16rem_1fr] lg:gap-16">
        <aside className="space-y-8 lg:sticky lg:top-24 lg:self-start">
          <div>
            <h2 className="font-semibold">My role</h2>
            <p className="mt-2 text-muted-foreground">{project.role}</p>
          </div>
          <div>
            <h2 className="mb-3 font-semibold">Technologies</h2>
            <TagList
              items={project.technologies}
              label={`${project.title} technologies`}
            />
          </div>
        </aside>
        <div className="max-w-3xl space-y-12">
          <Block title="What I contributed">
            <ul className="list-disc space-y-1.5 pl-5 text-lg">
              {project.contributions.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </Block>
          {(project.architecture || showPlaceholders) && (
            <Block title="System architecture">
              {project.architecture ? (
                <>
                  <p className="mb-6 text-muted-foreground">
                    A simplified view of the parts this project connects.
                  </p>
                  <ArchitectureDiagram
                    layers={project.architecture}
                    label={`${project.title} architecture, top to bottom`}
                  />
                </>
              ) : (
                <Missing label="System architecture" />
              )}
            </Block>
          )}
          {caseStudySections.map(({ key, title }) => {
            const section = project.caseStudy[key];
            if (!section && !showPlaceholders) return null;
            return (
              <Block key={key} title={title}>
                {!section && <Missing label={title} />}
                {section?.paragraphs?.map((text) => (
                  <p key={text} className="mb-4 text-lg text-pretty">
                    {text}
                  </p>
                ))}
                {section?.points && (
                  <ul className="list-disc space-y-1.5 pl-5 text-lg">
                    {section.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                )}
              </Block>
            );
          })}
          {(project.screenshots || showPlaceholders) && (
            <Block title="Screenshots">
              {project.screenshots ? (
                <div className="space-y-6">
                  {project.screenshots.map((shot) => (
                    <Image
                      key={shot.src}
                      {...shot}
                      alt={shot.alt}
                      sizes="(min-width: 1024px) 48rem, 100vw"
                      className="h-auto w-full rounded-xl border"
                    />
                  ))}
                </div>
              ) : (
                <Missing label="Screenshots" />
              )}
            </Block>
          )}
          <nav aria-label="Next project" className="border-t pt-8">
            <p className="text-sm text-muted-foreground">Next project</p>
            <Link
              href={`/projects/${next.slug}`}
              className="mt-1 inline-block font-heading text-2xl font-semibold underline-offset-4 hover:underline"
            >
              {next.title}
            </Link>
          </nav>
        </div>
      </Container>
    </article>
  );
}
