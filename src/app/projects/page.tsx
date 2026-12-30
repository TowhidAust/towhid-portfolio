import { ProjectsSection } from "@/components/sections/projects";
import { profile } from "@/data/profile";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Projects",
  description: `Case studies of products ${profile.name} has worked on, from cloud cost dashboards to online learning.`,
  path: "/projects",
});

export default function ProjectsPage() {
  return <ProjectsSection headingLevel="h1" />;
}
