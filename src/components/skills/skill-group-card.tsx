import { TechIcon } from "@/components/skills/tech-icon";
import { layerStyles } from "@/lib/layers";
import { cn } from "@/lib/utils";
import type { SkillGroup } from "@/types";

export function SkillGroupCard({ group }: { group: SkillGroup }) {
  const styles = layerStyles[group.layer];
  return (
    <section
      aria-labelledby={`skills-${group.id}`}
      className="h-full rounded-2xl border bg-card p-5 sm:p-6"
    >
      <h3
        id={`skills-${group.id}`}
        className="flex items-center gap-2.5 text-lg font-semibold"
      >
        <span aria-hidden className={cn("size-3 rounded-[3px]", styles.bg)} />
        {group.title}
      </h3>
      <ul className="mt-5 flex flex-wrap gap-2">
        {group.skills.map(({ name, description }) => (
          <li
            key={name}
            className="group/skill flex items-center gap-2.5 rounded-lg border px-3 py-2 transition-colors hover:border-input hover:bg-secondary"
          >
            <TechIcon
              name={name}
              layer={group.layer}
              className={cn(
                "size-5 shrink-0 transition-transform group-hover/skill:scale-110",
                styles.text,
              )}
            />
            <span className="text-sm">
              <span className="block font-medium">{name}</span>
              {description && (
                <span className="block text-muted-foreground">
                  {description}
                </span>
              )}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
