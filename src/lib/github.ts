import "server-only";
import { cacheLife } from "next/cache";
import { z } from "zod";
import { profile } from "@/data/profile";

const API = "https://api.github.com";
const { username, featuredRepos } = profile.github;

const userSchema = z.object({
  login: z.string(),
  bio: z.string().nullable(),
  public_repos: z.number(),
  followers: z.number(),
});

const repoSchema = z.object({
  name: z.string(),
  html_url: z.url(),
  description: z.string().nullable(),
  language: z.string().nullable(),
  stargazers_count: z.number(),
  fork: z.boolean(),
});

const graphSchema = z.object({
  data: z.object({
    user: z.object({
      pinnedItems: z.object({
        nodes: z.array(z.object({ name: z.string().optional() })),
      }),
      contributionsCollection: z.object({
        contributionCalendar: z.object({
          totalContributions: z.number(),
          weeks: z.array(
            z.object({
              contributionDays: z.array(
                z.object({ date: z.string(), contributionCount: z.number() }),
              ),
            }),
          ),
        }),
      }),
    }),
  }),
});

export type GitHubData = {
  bio: string | null;
  publicRepos: number;
  followers: number;
  languages: { name: string; count: number }[];
  repos: z.infer<typeof repoSchema>[];
  calendar:
    | z.infer<
        typeof graphSchema
      >["data"]["user"]["contributionsCollection"]["contributionCalendar"]
    | null;
};

async function request(path: string, init?: RequestInit): Promise<unknown> {
  const token = process.env.GITHUB_TOKEN;
  const response = await fetch(`${API}${path}`, {
    ...init,
    headers: {
      Accept: "application/vnd.github+json",
      ...(token && { Authorization: `Bearer ${token}` }),
    },
    signal: AbortSignal.timeout(8000),
  });
  if (!response.ok) throw new Error(`GitHub responded ${response.status}`);
  return response.json();
}

/** Pinned repositories and contributions are only available with a token. */
async function getGraph() {
  if (!process.env.GITHUB_TOKEN) return null;
  try {
    const query = `query ($login: String!) {
      user(login: $login) {
        pinnedItems(first: 6, types: REPOSITORY) { nodes { ... on Repository { name } } }
        contributionsCollection {
          contributionCalendar {
            totalContributions
            weeks { contributionDays { date contributionCount } }
          }
        }
      }
    }`;
    const body = JSON.stringify({ query, variables: { login: username } });
    return graphSchema.parse(
      await request("/graphql", { method: "POST", body }),
    ).data.user;
  } catch (error) {
    console.error("GitHub contributions are unavailable.", error);
    return null;
  }
}

/** Cached on the server. The token never reaches the browser. */
export async function getGitHubData(): Promise<GitHubData | null> {
  "use cache";
  try {
    const [user, allRepos, graph] = await Promise.all([
      request(`/users/${username}`).then((data) => userSchema.parse(data)),
      request(`/users/${username}/repos?per_page=100&sort=pushed`).then(
        (data) => z.array(repoSchema).parse(data),
      ),
      getGraph(),
    ]);
    cacheLife("hours");

    const own = allRepos.filter((repo) => !repo.fork);
    const counts = new Map<string, number>();
    for (const { language } of own) {
      if (language) counts.set(language, (counts.get(language) ?? 0) + 1);
    }
    const pinned = graph?.pinnedItems.nodes.flatMap(({ name }) => name ?? []);
    const chosen = pinned?.length ? pinned : featuredRepos;

    return {
      bio: user.bio,
      publicRepos: user.public_repos,
      followers: user.followers,
      languages: [...counts]
        .map(([name, count]) => ({ name, count }))
        .sort((a, b) => b.count - a.count)
        .slice(0, 5),
      repos: chosen.flatMap(
        (name) => own.find((repo) => repo.name === name) ?? [],
      ),
      calendar: graph?.contributionsCollection.contributionCalendar ?? null,
    };
  } catch (error) {
    // Retry soon instead of keeping a failure for hours.
    cacheLife("minutes");
    console.error("GitHub data is unavailable.", error);
    return null;
  }
}
