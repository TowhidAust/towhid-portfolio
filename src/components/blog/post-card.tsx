import Link from "next/link";
import type { Post } from "@/lib/blog";

export type PostSummary = Post & { dateLabel: string };

export function PostCard({ post }: { post: PostSummary }) {
  return (
    <article className="group relative flex h-full flex-col rounded-2xl border bg-card p-5 transition-colors hover:border-input sm:p-6">
      <p className="text-sm text-muted-foreground">{post.category}</p>
      <h3 className="mt-2 text-xl font-semibold tracking-tight">
        <Link
          href={`/blog/${post.slug}`}
          className="underline-offset-4 group-hover:underline after:absolute after:inset-0 after:rounded-2xl"
        >
          {post.title}
        </Link>
      </h3>
      <p className="mt-3 text-pretty text-muted-foreground">
        {post.description}
      </p>
      <p className="mt-auto flex flex-wrap justify-between gap-x-4 pt-5 text-sm text-muted-foreground">
        <time dateTime={post.publishedAt}>{post.dateLabel}</time>
        <span>{post.readingMinutes} min read</span>
      </p>
    </article>
  );
}
