import { Missing } from "@/components/ui/missing";
import { Section } from "@/components/ui/section";
import { achievements } from "@/data/achievements";
import { showPlaceholders } from "@/lib/placeholders";

export function Achievements() {
  if (achievements.length === 0 && !showPlaceholders) return null;
  return (
    <Section id="achievements" title="Achievements and certifications">
      {achievements.length === 0 ? (
        <Missing label="Verified achievements, awards and certifications" />
      ) : (
        <ul className="grid gap-4 md:grid-cols-2">
          {achievements.map((item) => (
            <li key={item.title} className="rounded-xl border bg-card p-5">
              <p className="text-sm text-muted-foreground">
                {[item.kind, item.issuer, item.date].filter(Boolean).join(", ")}
              </p>
              <h3 className="mt-1 text-lg font-semibold">
                {item.url ? (
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline underline-offset-4"
                  >
                    {item.title}
                  </a>
                ) : (
                  item.title
                )}
              </h3>
              {item.description && (
                <p className="mt-2 text-muted-foreground">{item.description}</p>
              )}
            </li>
          ))}
        </ul>
      )}
    </Section>
  );
}
