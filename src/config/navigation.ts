import { education } from "@/data/education";
import { showPlaceholders } from "@/lib/placeholders";
import type { NavItem } from "@/types";

const items: NavItem[] = [
  { label: "Home", href: "/", sectionId: "home" },
  { label: "About", href: "/#about", sectionId: "about", route: "/about" },
  {
    label: "Experience",
    href: "/#experience",
    sectionId: "experience",
    route: "/experience",
  },
  {
    label: "Projects",
    href: "/#projects",
    sectionId: "projects",
    route: "/projects",
  },
  { label: "Tech Stack", href: "/#tech-stack", sectionId: "tech-stack" },
  { label: "Education", href: "/#education", sectionId: "education" },
  { label: "Blog", href: "/blog", sectionId: "blog", route: "/blog" },
  {
    label: "Contact",
    href: "/#contact",
    sectionId: "contact",
    route: "/contact",
  },
];

/** Education has nothing to link to in production until entries are added. */
export const navItems = items.filter(
  ({ sectionId }) =>
    sectionId !== "education" || education.length > 0 || showPlaceholders,
);
