import { SkillExplorer } from "@/components/skills/skill-explorer";
import { SkillGroupCard } from "@/components/skills/skill-group-card";
import { Section } from "@/components/ui/section";
import { skillFilters, skillGroups } from "@/data/skills";

export function TechStack() {
  return (
    <Section
      id="tech-stack"
      title="Tech stack"
      description="The tools and practices I use, grouped by the part of the system they serve."
    >
      <SkillExplorer
        filters={skillFilters}
        groups={skillGroups.map((group, index) => ({
          id: group.id,
          filters: group.filters,
          // Each row pairs a narrow card with a wide one; bigger groups get the space.
          wide: [1, 2, 5, 7].includes(index),
          card: <SkillGroupCard group={group} />,
        }))}
      />
    </Section>
  );
}
