import { ContactForm } from "@/components/contact/contact-form";
import { CopyButton } from "@/components/ui/copy-button";
import { Missing } from "@/components/ui/missing";
import { Section } from "@/components/ui/section";
import { profile } from "@/data/profile";
import { showPlaceholders } from "@/lib/placeholders";

const linkClass = "font-medium underline underline-offset-4";

export function Contact({ headingLevel }: { headingLevel?: "h1" | "h2" }) {
  const { email, links, location, github } = profile;
  return (
    <Section
      id="contact"
      title="Let's connect"
      description="Have a role, a project or an engineering problem in mind? Send me a message."
      headingLevel={headingLevel}
    >
      <div className="grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
        <dl className="space-y-6">
          {(email || showPlaceholders) && (
            <div>
              <dt className="text-sm text-muted-foreground">Email</dt>
              <dd className="mt-1.5 flex flex-wrap items-center gap-3">
                {email ? (
                  <>
                    <a href={`mailto:${email}`} className={linkClass}>
                      {email}
                    </a>
                    <CopyButton label="Copy email" value={email} />
                  </>
                ) : (
                  <Missing label="Public email address" />
                )}
              </dd>
            </div>
          )}
          {(links.linkedin || showPlaceholders) && (
            <div>
              <dt className="text-sm text-muted-foreground">LinkedIn</dt>
              <dd className="mt-1.5">
                {links.linkedin ? (
                  <a
                    href={links.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={linkClass}
                  >
                    View profile
                  </a>
                ) : (
                  <Missing label="LinkedIn URL" />
                )}
              </dd>
            </div>
          )}
          <div>
            <dt className="text-sm text-muted-foreground">GitHub</dt>
            <dd className="mt-1.5">
              <a
                href={links.github}
                target="_blank"
                rel="noopener noreferrer"
                className={linkClass}
              >
                {github.username}
              </a>
            </dd>
          </div>
          <div>
            <dt className="text-sm text-muted-foreground">Location</dt>
            <dd className="mt-1.5 font-medium">{location}</dd>
          </div>
        </dl>
        <ContactForm />
      </div>
    </Section>
  );
}
