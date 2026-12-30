import createMDX from "@next/mdx";
import type { NextConfig } from "next";
import { readdirSync } from "node:fs";
import { projects } from "./src/data/projects";

const postSlugs = readdirSync("src/content/blog").map((file) =>
  file.replace(/\.mdx$/, ""),
);

/**
 * With Cache Components, notFound() runs after streaming starts, so unknown
 * slugs would answer with status 200. Every slug is known at build time, so
 * anything else is sent to a path with no page, which returns a real 404.
 */
const unknownSlug = (route: string, slugs: string[]) => ({
  source: `/${route}/:slug((?!(?:${slugs.join("|")})(?:\\.|$))[^/]+)`,
  destination: "/not-found",
});

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  async rewrites() {
    // Skipped in development, so new articles work without a restart.
    if (process.env.NODE_ENV !== "production") return [];
    return [
      unknownSlug(
        "projects",
        projects.map(({ slug }) => slug),
      ),
      unknownSlug("blog", postSlugs),
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

// Plugins are named by string because Turbopack needs serializable options.
const withMDX = createMDX({
  options: {
    remarkPlugins: ["remark-gfm"],
    rehypePlugins: [
      "rehype-slug",
      [
        "rehype-pretty-code",
        {
          theme: {
            light: "github-light-high-contrast",
            dark: "github-dark-dimmed",
          },
          keepBackground: false,
        },
      ],
    ],
  },
});

export default withMDX(nextConfig);
