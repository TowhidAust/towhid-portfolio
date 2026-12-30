import Link from "next/link";
import { PostCard } from "@/components/blog/post-card";
import { buttonVariants } from "@/components/ui/button";
import { Section } from "@/components/ui/section";
import { formatDate, getPosts } from "@/lib/blog";
import { cn } from "@/lib/utils";

export async function LatestPosts() {
  const posts = (await getPosts()).slice(0, 3);
  if (posts.length === 0) return null;
  return (
    <Section
      id="blog"
      title="From the blog"
      action={
        <Link
          href="/blog"
          className={cn(buttonVariants({ variant: "outline" }), "h-10 px-4")}
        >
          All articles
        </Link>
      }
    >
      <ul className="grid gap-5 md:grid-cols-3">
        {posts.map((post) => (
          <li key={post.slug}>
            <PostCard
              post={{ ...post, dateLabel: formatDate(post.publishedAt) }}
            />
          </li>
        ))}
      </ul>
    </Section>
  );
}
