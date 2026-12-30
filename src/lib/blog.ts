import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import GithubSlugger from "github-slugger";
import { z } from "zod";

const postSchema = z.object({
  title: z.string(),
  description: z.string(),
  category: z.enum(["Frontend", "Backend", "Database", "Software Engineering"]),
  tags: z.array(z.string()).min(1),
  publishedAt: z.iso.date(),
});

export type Post = z.infer<typeof postSchema> & {
  slug: string;
  readingMinutes: number;
};

export type Heading = { id: string; text: string; level: 2 | 3 };

const blogDirectory = path.join(process.cwd(), "src/content/blog");

export const postSlugs = readdirSync(blogDirectory)
  .filter((file) => file.endsWith(".mdx"))
  .map((file) => file.replace(/\.mdx$/, ""));

const readSource = (slug: string) =>
  readFileSync(path.join(blogDirectory, `${slug}.mdx`), "utf8");

export async function loadPost(slug: string) {
  const mdx = await import(`@/content/blog/${slug}.mdx`);
  const words = readSource(slug).split(/\s+/).length;
  const post: Post = {
    ...postSchema.parse(mdx.metadata),
    slug,
    readingMinutes: Math.max(1, Math.round(words / 220)),
  };
  return { post, Content: mdx.default };
}

/** Every post, newest first. */
export async function getPosts(): Promise<Post[]> {
  const loaded = await Promise.all(postSlugs.map(loadPost));
  return loaded
    .map(({ post }) => post)
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}

/** Uses the same slugger as rehype-slug, so ids match the rendered headings. */
export function getHeadings(slug: string): Heading[] {
  const slugger = new GithubSlugger();
  const withoutCode = readSource(slug).replace(/```[\s\S]*?```/g, "");
  return [...withoutCode.matchAll(/^(#{2,3}) (.+)$/gm)].map(
    ([, hashes, raw]) => {
      const text = raw.replace(/[`*]/g, "").trim();
      return {
        id: slugger.slug(text),
        text,
        level: hashes.length === 2 ? 2 : 3,
      };
    },
  );
}

/** Posts that share the most tags, with the same category as a tie-breaker. */
export function getRelatedPosts(current: Post, posts: Post[], limit = 2) {
  const score = (post: Post) =>
    post.tags.filter((tag) => current.tags.includes(tag)).length * 2 +
    (post.category === current.category ? 1 : 0);
  return posts
    .filter((post) => post.slug !== current.slug)
    .sort((a, b) => score(b) - score(a))
    .slice(0, limit);
}

export const formatDate = (date: string) =>
  new Intl.DateTimeFormat("en", { dateStyle: "long", timeZone: "UTC" }).format(
    new Date(date),
  );
