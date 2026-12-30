import { Missing } from "@/components/ui/missing";
import { Section } from "@/components/ui/section";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";
import { layerStyles } from "@/lib/layers";
import { showPlaceholders } from "@/lib/placeholders";
import { cn } from "@/lib/utils";

const databases = ["MySQL", "MongoDB", "PostgreSQL"];

const stats = [
  { value: profile.yearsOfExperience, label: "years of experience" },
  { value: String(projects.length), label: "featured projects" },
  {
    value: String(databases.length),
    label: "databases in my toolkit",
  },
];

export function About({ headingLevel }: { headingLevel?: "h1" | "h2" }) {
  return (
    <Section
      id="about"
      title="About me"
      headingLevel={headingLevel}
      contentTitle="Background"
    >
      <div className="grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-14">
        <div className="space-y-8">
          <div className="space-y-4 text-lg text-pretty">
            {profile.summary.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <div>
            <h3 className="text-xl font-semibold">How I work</h3>
            <dl className="mt-4 divide-y border-y">
              {profile.philosophy.map(({ title, text }) => (
                <div key={title} className="py-4">
                  <dt className="font-medium">{title}</dt>
                  <dd className="mt-1 text-muted-foreground">{text}</dd>
                </div>
              ))}
            </dl>
          </div>
          {(profile.careerInterests || showPlaceholders) && (
            <div>
              <h3 className="text-xl font-semibold">What interests me next</h3>
              <p className="mt-2">
                {profile.careerInterests ?? (
                  <Missing label="Career interests" />
                )}
              </p>
            </div>
          )}
        </div>
        <div className="grid grid-cols-3 content-start gap-3 sm:gap-4">
          {stats.map(({ value, label }) => (
            <div key={label} className="rounded-xl border bg-card p-4 sm:p-5">
              <p className="font-heading text-4xl font-semibold">{value}</p>
              <p className="mt-1 text-sm text-muted-foreground">{label}</p>
            </div>
          ))}
          {profile.expertise.map(({ layer, title, text }) => (
            <div
              key={title}
              className="col-span-3 rounded-xl border bg-card p-5"
            >
              <h3 className="flex items-center gap-2.5 text-lg font-semibold">
                <span
                  aria-hidden
                  className={cn("size-3 rounded-[3px]", layerStyles[layer].bg)}
                />
                {title}
              </h3>
              <p className="mt-2 text-muted-foreground">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
