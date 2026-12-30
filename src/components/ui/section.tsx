import type { ReactNode } from "react";
import { Container } from "@/components/ui/container";
import { cn } from "@/lib/utils";

type SectionProps = {
  id: string;
  title: string;
  description?: string;
  action?: ReactNode;
  /** Use "h1" when the section is the main content of its own page. */
  headingLevel?: "h1" | "h2";
  /** Screen reader heading between a page's h1 and the h3s in its content. */
  contentTitle?: string;
  className?: string;
  children: ReactNode;
};

export function Section({
  id,
  title,
  description,
  action,
  headingLevel: Heading = "h2",
  contentTitle,
  className,
  children,
}: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={cn("py-14 sm:py-20", className)}
    >
      <Container>
        <div className="mb-10 flex flex-wrap items-end justify-between gap-x-8 gap-y-4 sm:mb-12">
          <div className="max-w-2xl space-y-3">
            <Heading
              id={`${id}-title`}
              className="text-3xl font-semibold tracking-tight sm:text-4xl"
            >
              {title}
            </Heading>
            {description && (
              <p className="text-lg text-pretty text-muted-foreground">
                {description}
              </p>
            )}
          </div>
          {action}
        </div>
        {Heading === "h1" && contentTitle && (
          <h2 className="sr-only">{contentTitle}</h2>
        )}
        {children}
      </Container>
    </section>
  );
}
