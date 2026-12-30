import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { projects } from "@/data/projects";
import { getPosts } from "@/lib/blog";

const pages = [
  "/",
  "/about",
  "/experience",
  "/projects",
  "/blog",
  "/resume",
  "/contact",
];
const absolute = (path: string) => new URL(path, siteConfig.url).href;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await getPosts();
  return [
    ...pages.map((path) => ({ url: absolute(path) })),
    ...projects.map(({ slug }) => ({ url: absolute(`/projects/${slug}`) })),
    ...posts.map(({ slug, publishedAt }) => ({
      url: absolute(`/blog/${slug}`),
      lastModified: publishedAt,
    })),
  ];
}
