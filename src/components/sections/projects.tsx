import { ProjectCard } from "@/components/projects/project-card";
import { ProjectGallery } from "@/components/projects/project-gallery";
import { Section } from "@/components/ui/section";
import { projects } from "@/data/projects";

export function ProjectsSection({
  headingLevel,
}: {
  headingLevel?: "h1" | "h2";
}) {
  return (
    <Section
      id="projects"
      title="Projects"
      description="Products I have worked on, with my role in each one. Open a project for the case study."
      headingLevel={headingLevel}
      contentTitle="All projects"
    >
      <ProjectGallery
        items={projects.map((project) => ({
          id: project.slug,
          types: project.types,
          card: <ProjectCard project={project} />,
        }))}
      />
    </Section>
  );
}
