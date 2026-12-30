import type { ReactNode } from "react";
import { ResumeLink } from "@/components/layout/resume-link";
import { PrintButton } from "@/components/resume/print-button";
import { Container } from "@/components/ui/container";
import { Missing } from "@/components/ui/missing";
import { siteConfig } from "@/config/site";
import { education } from "@/data/education";
import { experiences } from "@/data/experience";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";
import { skillGroups } from "@/data/skills";
import { pageMetadata } from "@/lib/metadata";
import { showPlaceholders } from "@/lib/placeholders";

export const metadata = pageMetadata({
  title: "Resume",
  description: `Resume of ${profile.name}, ${profile.title}.`,
  path: "/resume",
});

function ResumeSection({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="mt-8 print:mt-5">
      <h2 className="mb-3 break-after-avoid border-b pb-1.5 text-xl font-semibold print:text-base">
        {title}
      </h2>
      {children}
    </section>
  );
}

export default function ResumePage() {
  const contacts = [
    profile.location,
    profile.email,
    profile.links.linkedin,
    profile.links.github,
    siteConfig.url.includes("localhost") ? undefined : siteConfig.url,
  ].filter((item) => item !== undefined);

  return (
    <Container className="max-w-4xl py-12 sm:py-16 print:max-w-none print:p-0">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4 print:hidden">
        <p className="text-muted-foreground">
          This page is laid out to print cleanly on A4.
        </p>
        {profile.resumePdf ? (
          <ResumeLink label="Download PDF" variant="default" />
        ) : (
          <PrintButton />
        )}
      </div>
      <article className="rounded-2xl border bg-card p-6 sm:p-10 print:border-0 print:p-0 print:text-[10.5pt] print:leading-snug">
        <header>
          <h1 className="text-4xl font-semibold tracking-tight print:text-3xl">
            {profile.name}
          </h1>
          <p className="mt-1 text-lg text-primary">{profile.title}</p>
          <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm break-all text-muted-foreground">
            {contacts.map((item) => (
              <li key={item}>{item.replace("https://", "")}</li>
            ))}
            {showPlaceholders && !profile.email && (
              <li>
                <Missing label="Email" />
              </li>
            )}
            {showPlaceholders && !profile.links.linkedin && (
              <li>
                <Missing label="LinkedIn" />
              </li>
            )}
          </ul>
        </header>
        <ResumeSection title="Summary">
          <p>
            {profile.title} with {profile.yearsOfExperience} years of
            experience. {profile.summary[1]}
          </p>
        </ResumeSection>
        <ResumeSection title="Experience">
          {experiences.map((item) => (
            <div key={`${item.company}-${item.role}`} className="mb-5">
              <div className="flex flex-wrap justify-between gap-x-6">
                <h3 className="text-lg font-semibold print:text-[11.5pt]">
                  {item.role}, {item.company}
                </h3>
                {item.startDate ? (
                  <p className="text-muted-foreground">
                    {item.startDate} to {item.endDate ?? "Present"}
                  </p>
                ) : (
                  <Missing label="Employment dates" />
                )}
              </div>
              <ul className="mt-2 list-disc space-y-1 pl-5">
                {[...item.responsibilities, ...item.achievements].map(
                  (text) => (
                    <li key={text}>{text}</li>
                  ),
                )}
              </ul>
              <p className="mt-2 text-muted-foreground">
                {item.technologies.join(", ")}
              </p>
            </div>
          ))}
        </ResumeSection>
        <ResumeSection title="Projects">
          <ul className="space-y-3">
            {projects.map((project) => (
              <li key={project.slug} className="break-inside-avoid">
                <h3 className="font-semibold">
                  {project.title}
                  <span className="font-sans font-normal text-muted-foreground">
                    {" "}
                    ({project.category})
                  </span>
                </h3>
                <p>{project.description}</p>
                <p className="text-muted-foreground">
                  {project.role} with {project.technologies.join(", ")}
                </p>
              </li>
            ))}
          </ul>
        </ResumeSection>
        <ResumeSection title="Technical skills">
          <dl className="space-y-2">
            {skillGroups.map((group) => (
              <div
                key={group.id}
                className="grid break-inside-avoid gap-x-4 sm:grid-cols-[13rem_1fr] print:grid-cols-[12rem_1fr]"
              >
                <dt className="font-medium">{group.title}</dt>
                <dd className="text-muted-foreground">
                  {group.skills.map((skill) => skill.name).join(", ")}
                </dd>
              </div>
            ))}
          </dl>
        </ResumeSection>
        {(education.length > 0 || showPlaceholders) && (
          <ResumeSection title="Education">
            {education.length === 0 && (
              <Missing label="Degree, institution and graduation year" />
            )}
            {education.map((item) => (
              <p key={item.degree}>
                <span className="font-medium">{item.degree}</span>,{" "}
                {[item.department, item.institution, item.graduationYear]
                  .filter(Boolean)
                  .join(", ")}
              </p>
            ))}
          </ResumeSection>
        )}
      </article>
    </Container>
  );
}
