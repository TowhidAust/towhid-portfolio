import { ExperienceSection } from "@/components/sections/experience";
import { profile } from "@/data/profile";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Experience",
  description: `Work experience of ${profile.name}, ${profile.title}.`,
  path: "/experience",
});

export default function ExperiencePage() {
  return <ExperienceSection headingLevel="h1" />;
}
