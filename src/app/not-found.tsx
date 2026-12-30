import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { cn } from "@/lib/utils";

export default function NotFound() {
  return (
    <Container className="py-20 sm:py-28">
      <p className="font-mono text-layer-security">404 Not Found</p>
      <h1 className="mt-4 max-w-xl text-4xl font-semibold tracking-tight sm:text-5xl">
        This request didn&apos;t reach a page.
      </h1>
      <p className="mt-4 max-w-lg text-lg text-muted-foreground">
        The address may have changed or never existed. These will get you back
        on track.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/" className={cn(buttonVariants(), "h-11 px-5")}>
          Back to home
        </Link>
        <Link
          href="/projects"
          className={cn(buttonVariants({ variant: "outline" }), "h-11 px-5")}
        >
          See projects
        </Link>
      </div>
    </Container>
  );
}
