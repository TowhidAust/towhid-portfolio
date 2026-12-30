import { Missing } from "@/components/ui/missing";
import { Section } from "@/components/ui/section";
import { education } from "@/data/education";
import { showPlaceholders } from "@/lib/placeholders";

export function EducationSection() {
  if (education.length === 0 && !showPlaceholders) return null;
  return (
    <Section id="education" title="Education">
      <ol className="space-y-8 border-l pl-6 sm:pl-10">
        {education.map((entry) => (
          <li key={`${entry.institution}-${entry.degree}`}>
            <h3 className="text-xl font-semibold">{entry.degree}</h3>
            <p className="mt-1">
              {entry.institution}
              {entry.department && `, ${entry.department}`}
            </p>
            {entry.graduationYear && (
              <p className="mt-1 text-sm text-muted-foreground">
                Graduated {entry.graduationYear}
              </p>
            )}
            {entry.achievements && (
              <ul className="mt-3 list-disc space-y-1.5 pl-5 text-muted-foreground">
                {entry.achievements.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            )}
          </li>
        ))}
        {education.length === 0 && (
          <li className="flex flex-wrap gap-2">
            <Missing label="Institution" />
            <Missing label="Degree" />
            <Missing label="Department" />
            <Missing label="Graduation year" />
            <Missing label="Academic achievements" />
          </li>
        )}
      </ol>
    </Section>
  );
}
