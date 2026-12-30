import { Logo } from "@/components/layout/logo";
import { ResumeLink } from "@/components/layout/resume-link";
import { DesktopNav, MobileNav } from "@/components/layout/site-nav";
import { SocialLinks } from "@/components/layout/social-links";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { Container } from "@/components/ui/container";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b bg-background/90 backdrop-blur-md print:hidden">
      <Container className="flex h-16 items-center justify-between gap-4">
        <Logo />
        <DesktopNav />
        <div className="flex items-center gap-1">
          <ThemeToggle />
          <ResumeLink label="Download CV" className="hidden sm:inline-flex" />
          <MobileNav>
            <ResumeLink label="Download CV" />
            <SocialLinks />
          </MobileNav>
        </div>
      </Container>
    </header>
  );
}
