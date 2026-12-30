import { ChevronDownIcon } from "lucide-react";
import Image from "next/image";
import { Missing } from "@/components/ui/missing";
import { TagList } from "@/components/ui/tag";
import { layerStyles } from "@/lib/layers";
import { showPlaceholders } from "@/lib/placeholders";
import { cn } from "@/lib/utils";
import type { Experience } from "@/types";

/** Native <details>, so it expands without any client-side JavaScript. */
export function ExperienceCard({
  experience,
  defaultOpen,
}: {
  experience: Experience;
  defaultOpen?: boolean;
}) {
  const { company, role, logo, startDate, endDate, employmentType, location } =
    experience;
  return (
    <details
      open={defaultOpen}
      className="expandable group rounded-2xl border bg-card"
    >
      <summary className="flex cursor-pointer list-none items-start gap-4 p-5 sm:p-6 [&::-webkit-details-marker]:hidden">
        {logo ? (
          <Image
            src={logo}
            alt=""
            width={48}
            height={48}
            className="size-12 rounded-lg"
          />
        ) : (
          <span
            aria-hidden
            className="grid size-12 shrink-0 place-items-center rounded-lg bg-secondary font-heading text-xl font-semibold"
          >
            {company.charAt(0)}
          </span>
        )}
        <span className="min-w-0 flex-1">
          <span className="block font-heading text-xl font-semibold">
            {role}
          </span>
          <span className="block text-muted-foreground">{company}</span>
          <span className="mt-2 flex flex-wrap gap-x-4 gap-y-1.5 text-sm text-muted-foreground">
            {startDate ? (
              <span>
                {startDate} to {endDate ?? "Present"}
              </span>
            ) : (
              <Missing label="Employment dates" />
            )}
            {employmentType ? (
              <span>{employmentType}</span>
            ) : (
              <Missing label="Employment type" />
            )}
            {location ? <span>{location}</span> : <Missing label="Location" />}
          </span>
        </span>
        <ChevronDownIcon
          aria-hidden
          className="mt-1 size-5 shrink-0 text-muted-foreground transition-transform group-open:rotate-180"
        />
      </summary>
      <div className="space-y-8 border-t p-5 sm:p-6">
        <p className="max-w-2xl text-pretty">{experience.summary}</p>
        <div>
          <h3 className="font-semibold">Responsibilities</h3>
          <ul className="mt-3 max-w-2xl list-disc space-y-1.5 pl-5 text-muted-foreground">
            {experience.responsibilities.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="font-semibold">Technical contributions</h3>
          <dl className="mt-3 grid gap-x-8 gap-y-5 sm:grid-cols-2 lg:grid-cols-3">
            {experience.contributions.map(({ area, layer, text }) => (
              <div key={area}>
                <dt className="flex items-center gap-2 font-medium">
                  <span
                    aria-hidden
                    className={cn(
                      "size-2.5 rounded-[3px]",
                      layerStyles[layer].bg,
                    )}
                  />
                  {area}
                </dt>
                <dd className="mt-1 text-sm text-muted-foreground">{text}</dd>
              </div>
            ))}
          </dl>
        </div>
        {(experience.achievements.length > 0 || showPlaceholders) && (
          <div>
            <h3 className="font-semibold">Achievements</h3>
            {experience.achievements.length > 0 ? (
              <ul className="mt-3 list-disc space-y-1.5 pl-5 text-muted-foreground">
                {experience.achievements.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            ) : (
              <Missing label="Major achievements" className="mt-3" />
            )}
          </div>
        )}
        <TagList
          items={experience.technologies}
          label={`Technologies used at ${company}`}
        />
      </div>
    </details>
  );
}
