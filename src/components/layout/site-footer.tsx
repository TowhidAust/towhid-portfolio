import Link from "next/link";
import { SocialLinks } from "@/components/layout/social-links";
import { Container } from "@/components/ui/container";
import { navItems } from "@/config/navigation";
import { profile } from "@/data/profile";

export function SiteFooter() {
  return (
    <footer className="border-t print:hidden">
      <Container className="flex flex-col gap-6 py-10 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-heading font-semibold">{profile.name}</p>
          <p className="text-sm text-muted-foreground">{profile.title}</p>
        </div>
        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-5 text-sm">
            {navItems.map(({ label, href }) => (
              <li key={href}>
                <Link
                  href={href}
                  className="block py-2 text-muted-foreground hover:text-foreground"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <SocialLinks />
      </Container>
    </footer>
  );
}
