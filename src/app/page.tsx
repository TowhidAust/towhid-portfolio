import { About } from "@/components/sections/about";
import { Achievements } from "@/components/sections/achievements";
import { ArchitectureSection } from "@/components/sections/architecture";
import { Contact } from "@/components/sections/contact";
import { EducationSection } from "@/components/sections/education";
import { ExperienceSection } from "@/components/sections/experience";
import { GitHubSection } from "@/components/sections/github-section";
import { Hero } from "@/components/sections/hero";
import { LatestPosts } from "@/components/sections/latest-posts";
import { ProjectsSection } from "@/components/sections/projects";
import { TechStack } from "@/components/sections/tech-stack";
import { TerminalSection } from "@/components/sections/terminal-section";
import { JsonLd } from "@/components/ui/json-ld";
import { siteConfig } from "@/config/site";
import { profile } from "@/data/profile";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({ path: "/" });

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      name: profile.name,
      jobTitle: profile.title,
      description: profile.intro,
      url: siteConfig.url,
      worksFor: { "@type": "Organization", name: profile.company },
      address: { "@type": "PostalAddress", addressCountry: profile.location },
      knowsAbout: profile.coreStack,
      sameAs: Object.values(profile.links),
    },
    { "@type": "WebSite", name: siteConfig.name, url: siteConfig.url },
  ],
};

export default function HomePage() {
  return (
    <>
      <JsonLd data={structuredData} />
      <Hero />
      <About />
      <ExperienceSection />
      <ProjectsSection />
      <TechStack />
      <ArchitectureSection />
      <GitHubSection />
      <EducationSection />
      <Achievements />
      <LatestPosts />
      <TerminalSection />
      <Contact />
    </>
  );
}
