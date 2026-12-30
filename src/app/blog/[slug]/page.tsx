import { ArrowLeftIcon } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PostCard } from "@/components/blog/post-card";
import { ShareLinks } from "@/components/blog/share-links";
import { Container } from "@/components/ui/container";
import { JsonLd } from "@/components/ui/json-ld";
import { TagList } from "@/components/ui/tag";
import { siteConfig } from "@/config/site";
import {
  formatDate,
  getHeadings,
  getPosts,
  getRelatedPosts,
  loadPost,
  postSlugs,
} from "@/lib/blog";
import { pageMetadata } from "@/lib/metadata";

/** Every known slug is prerendered. next.config.ts sends unknown ones to the 404 page. */
export const instant = false;

export function generateStaticParams() {
  return postSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  if (!postSlugs.includes(slug)) return {};
  const { post } = await loadPost(slug);
  return pageMetadata({
    title: post.title,
    description: post.description,
    path: `/blog/${slug}`,
    article: { publishedTime: post.publishedAt, tags: post.tags },
  });
}

export default async function PostPage({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  if (!postSlugs.includes(slug)) notFound();

  const { post, Content } = await loadPost(slug);
  const headings = getHeadings(slug);
  const related = getRelatedPosts(post, await getPosts());

  return (
    <Container className="py-12 sm:py-16">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: post.title,
          description: post.description,
          datePublished: post.publishedAt,
          keywords: post.tags,
          url: new URL(`/blog/${slug}`, siteConfig.url).href,
          author: {
            "@type": "Person",
            name: siteConfig.name,
            url: siteConfig.url,
          },
        }}
      />
      <Link
        href="/blog"
        className="inline-flex min-h-10 items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeftIcon aria-hidden className="size-4" />
        All articles
      </Link>
      <div className="mt-4 grid grid-cols-[minmax(0,1fr)] gap-10 lg:grid-cols-[minmax(0,44rem)_14rem] lg:justify-between">
        <article>
          <header>
            <p className="text-muted-foreground">{post.category}</p>
            <h1 className="mt-2 text-4xl font-semibold tracking-tight sm:text-5xl">
              {post.title}
            </h1>
            <p className="mt-5 flex flex-wrap gap-x-6 text-muted-foreground">
              <time dateTime={post.publishedAt}>
                {formatDate(post.publishedAt)}
              </time>
              <span>{post.readingMinutes} min read</span>
            </p>
          </header>
          <div className="mt-10 text-lg">
            <Content />
          </div>
          <footer className="mt-12 space-y-6 border-t pt-8">
            <TagList items={post.tags} label="Tags" />
            <ShareLinks title={post.title} path={`/blog/${slug}`} />
          </footer>
        </article>
        <aside className="order-first lg:order-none">
          <nav
            aria-labelledby="toc-title"
            className="rounded-xl border bg-card p-5 lg:sticky lg:top-24 lg:border-0 lg:bg-transparent lg:p-0"
          >
            <h2 id="toc-title" className="font-semibold">
              On this page
            </h2>
            <ul className="mt-2 text-sm">
              {headings.map(({ id, text, level }) => (
                <li key={id} className={level === 3 ? "pl-4" : undefined}>
                  <a
                    href={`#${id}`}
                    className="block py-1.5 text-muted-foreground hover:text-foreground"
                  >
                    {text}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </aside>
      </div>
      {related.length > 0 && (
        <section aria-labelledby="related-title" className="mt-16">
          <h2 id="related-title" className="text-2xl font-semibold">
            Related articles
          </h2>
          <ul className="mt-6 grid gap-5 md:grid-cols-2">
            {related.map((item) => (
              <li key={item.slug}>
                <PostCard
                  post={{ ...item, dateLabel: formatDate(item.publishedAt) }}
                />
              </li>
            ))}
          </ul>
        </section>
      )}
    </Container>
  );
}
