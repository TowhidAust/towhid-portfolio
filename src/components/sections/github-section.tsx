import { StarIcon } from "lucide-react";
import { ContributionCalendar } from "@/components/github/contribution-calendar";
import { GitHubIcon } from "@/components/ui/brand-icons";
import { buttonVariants } from "@/components/ui/button";
import { Section } from "@/components/ui/section";
import { profile } from "@/data/profile";
import { getGitHubData } from "@/lib/github";
import { cn } from "@/lib/utils";

const readableName = (name: string) => name.replace(/[-_]/g, " ");

export async function GitHubSection() {
  const data = await getGitHubData();
  return (
    <Section
      id="github"
      title="Open on GitHub"
      description={
        data
          ? `${data.publicRepos} public repositories, mostly ${data.languages
              .slice(0, 3)
              .map(({ name }) => name)
              .join(", ")}.`
          : "Personal projects and experiments."
      }
      action={
        <a
          href={profile.links.github}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(buttonVariants({ variant: "outline" }), "h-10 px-4")}
        >
          <GitHubIcon />
          {profile.github.username}
        </a>
      }
    >
      {data ? (
        <div className="space-y-5">
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {data.repos.map((repo) => (
              <li
                key={repo.name}
                className="relative flex flex-col rounded-xl border bg-card p-5 transition-colors hover:border-input"
              >
                <h3 className="font-mono font-medium">
                  <a
                    href={repo.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="after:absolute after:inset-0 after:rounded-xl"
                  >
                    {repo.name}
                  </a>
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  {repo.description ??
                    `Source code for ${readableName(repo.name)}`}
                </p>
                <p className="mt-auto flex gap-5 pt-4 text-sm">
                  {repo.language && <span>{repo.language}</span>}
                  {repo.stargazers_count > 0 && (
                    <span className="inline-flex items-center gap-1">
                      <StarIcon aria-hidden className="size-3.5" />
                      {repo.stargazers_count}
                      <span className="sr-only"> stars</span>
                    </span>
                  )}
                </p>
              </li>
            ))}
          </ul>
          {data.calendar && <ContributionCalendar calendar={data.calendar} />}
        </div>
      ) : (
        <p className="text-muted-foreground">
          Repositories can&apos;t be loaded right now. You can still browse them
          on GitHub.
        </p>
      )}
    </Section>
  );
}
