import { Contact } from "@/components/sections/contact";
import { profile } from "@/data/profile";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Contact",
  description: `Get in touch with ${profile.name} about a role, project or collaboration.`,
  path: "/contact",
});

export default function ContactPage() {
  return <Contact headingLevel="h1" />;
}
