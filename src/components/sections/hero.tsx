import Link from "next/link";
import { ResumeLink } from "@/components/layout/resume-link";
import { SocialLinks } from "@/components/layout/social-links";
import { RequestTrace } from "@/components/sections/request-trace";
import { Avatar } from "@/components/ui/avatar";
import { buttonVariants } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { profile } from "@/data/profile";
import { cn } from "@/lib/utils";

export function Hero() {
  return (
    <section id="home" aria-labelledby="home-title" className="border-b">
      <Container className="grid items-center gap-12 py-14 sm:py-20 lg:grid-cols-[1.1fr_1fr] lg:gap-14">
        <div>
          <div className="flex items-center gap-4">
            <Avatar />
            <div>
              <p className="font-heading text-lg font-semibold">
                {profile.name}
              </p>
              <p className="text-muted-foreground">{profile.title}</p>
            </div>
          </div>
          <h1
            id="home-title"
            className="mt-8 text-4xl leading-[1.08] font-semibold tracking-tight sm:text-5xl xl:text-6xl"
          >
            {profile.headline}
          </h1>
          <p className="mt-6 max-w-xl text-lg text-pretty text-muted-foreground">
            {profile.intro}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/#projects"
              className={cn(buttonVariants(), "h-11 px-5 text-base")}
            >
              Explore projects
            </Link>
            <ResumeLink
              label="Download resume"
              className="h-11 px-5 text-base"
            />
            <Link
              href="/#contact"
              className={cn(
                buttonVariants({ variant: "ghost" }),
                "h-11 px-5 text-base",
              )}
            >
              Let&apos;s connect
            </Link>
          </div>
          <div className="mt-6">
            <SocialLinks />
          </div>
        </div>
        <RequestTrace />
        <dl className="grid gap-6 border-t pt-8 sm:grid-cols-[auto_auto_1fr] sm:gap-12 lg:col-span-2">
          <div>
            <dt className="text-sm text-muted-foreground">Experience</dt>
            <dd className="mt-1 font-medium">
              {profile.yearsOfExperience} years
            </dd>
          </div>
          <div>
            <dt className="text-sm text-muted-foreground">Based in</dt>
            <dd className="mt-1 font-medium">{profile.location}</dd>
          </div>
          <div>
            <dt className="text-sm text-muted-foreground">Primary stack</dt>
            <dd className="mt-1 font-medium">{profile.coreStack.join(", ")}</dd>
          </div>
        </dl>
      </Container>
    </section>
  );
}
