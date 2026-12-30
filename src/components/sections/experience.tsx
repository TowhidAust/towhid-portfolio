import { ExperienceCard } from "@/components/experience/experience-card";
import { Section } from "@/components/ui/section";
import { experiences } from "@/data/experience";

export function ExperienceSection({
  headingLevel,
}: {
  headingLevel?: "h1" | "h2";
}) {
  return (
    <Section
      id="experience"
      title="Work experience"
      description="Where I have worked, and what I contributed at each layer."
      headingLevel={headingLevel}
      contentTitle="Positions"
    >
      <ol className="space-y-8 border-l pl-6 sm:pl-10">
        {experiences.map((experience, index) => (
          <li
            key={`${experience.company}-${experience.role}`}
            className="relative"
          >
            <span
              aria-hidden
              className="absolute top-11 -left-6 size-3 -translate-x-1/2 rounded-full border-2 border-primary bg-background sm:top-12 sm:-left-10"
            />
            <ExperienceCard experience={experience} defaultOpen={index === 0} />
          </li>
        ))}
      </ol>
    </Section>
  );
}
