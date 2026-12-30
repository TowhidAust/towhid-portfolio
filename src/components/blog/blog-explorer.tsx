"use client";

import { SearchIcon } from "lucide-react";
import { useState } from "react";
import { PostCard, type PostSummary } from "@/components/blog/post-card";
import { Button } from "@/components/ui/button";
import { FilterButton } from "@/components/ui/filter-button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function BlogExplorer({ posts }: { posts: PostSummary[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string | null>(null);
  const [tag, setTag] = useState<string | null>(null);

  const categories = [...new Set(posts.map((post) => post.category))];
  const tags = [...new Set(posts.flatMap((post) => post.tags))].sort();
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);

  const visible = posts.filter((post) => {
    const text = [post.title, post.description, post.category, ...post.tags]
      .join(" ")
      .toLowerCase();
    return (
      (!category || post.category === category) &&
      (!tag || post.tags.includes(tag)) &&
      words.every((word) => text.includes(word))
    );
  });

  const reset = () => {
    setQuery("");
    setCategory(null);
    setTag(null);
  };

  return (
    <>
      <div className="mb-10 space-y-5">
        <div className="relative max-w-md">
          <Label htmlFor="blog-search" className="sr-only">
            Search articles
          </Label>
          <SearchIcon
            aria-hidden
            className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
          />
          <Input
            id="blog-search"
            type="search"
            placeholder="Search articles"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            className="h-11 pl-9"
          />
        </div>
        <div
          role="group"
          aria-label="Filter by category"
          className="flex flex-wrap gap-2"
        >
          <FilterButton active={!category} onClick={() => setCategory(null)}>
            All
          </FilterButton>
          {categories.map((item) => (
            <FilterButton
              key={item}
              active={category === item}
              onClick={() => setCategory(item)}
            >
              {item}
            </FilterButton>
          ))}
        </div>
        <div
          role="group"
          aria-label="Filter by tag"
          className="flex flex-wrap gap-x-4 gap-y-1"
        >
          {tags.map((item) => (
            <button
              key={item}
              type="button"
              aria-pressed={tag === item}
              onClick={() => setTag(tag === item ? null : item)}
              className="min-h-8 text-sm text-muted-foreground underline-offset-4 hover:text-foreground aria-pressed:font-medium aria-pressed:text-primary aria-pressed:underline"
            >
              {item}
            </button>
          ))}
        </div>
      </div>
      <p role="status" className="sr-only">
        {visible.length} articles shown
      </p>
      {visible.length > 0 ? (
        <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {visible.map((post) => (
            <li key={post.slug}>
              <PostCard post={post} />
            </li>
          ))}
        </ul>
      ) : (
        <div className="rounded-2xl border border-dashed p-8">
          <p>No articles match this search.</p>
          <Button variant="outline" className="mt-4 h-10 px-4" onClick={reset}>
            Clear search and filters
          </Button>
        </div>
      )}
    </>
  );
}
