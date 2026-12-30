import { About } from "@/components/sections/about";
import { profile } from "@/data/profile";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "About",
  description: `About ${profile.name}: background, engineering approach and areas of expertise.`,
  path: "/about",
});

export default function AboutPage() {
  return <About headingLevel="h1" />;
}
