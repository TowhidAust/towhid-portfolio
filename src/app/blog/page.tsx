import { BlogExplorer } from "@/components/blog/blog-explorer";
import { Section } from "@/components/ui/section";
import { formatDate, getPosts } from "@/lib/blog";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Blog",
  description:
    "Technical notes on frontend, backend, databases and software engineering.",
  path: "/blog",
});

export default async function BlogPage() {
  const posts = await getPosts();
  return (
    <Section
      id="blog"
      title="Blog"
      headingLevel="h1"
      contentTitle="Articles"
      description="Technical notes on frontend, backend, databases and software engineering."
    >
      <BlogExplorer
        posts={posts.map((post) => ({
          ...post,
          dateLabel: formatDate(post.publishedAt),
        }))}
      />
    </Section>
  );
}
