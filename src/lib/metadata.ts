import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

type PageMetadata = {
  title?: string;
  description?: string;
  path: `/${string}`;
  article?: { publishedTime: string; tags: string[] };
};

/** Title, canonical URL, Open Graph and X metadata for one page. */
export function pageMetadata({
  title,
  description = siteConfig.description,
  path,
  article,
}: PageMetadata): Metadata {
  const socialTitle = title
    ? `${title} | ${siteConfig.name}`
    : siteConfig.title;
  const shared = {
    url: path,
    siteName: siteConfig.name,
    title: socialTitle,
    description,
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: siteConfig.title,
      },
    ],
  };
  return {
    ...(title && { title }),
    description,
    alternates: { canonical: path },
    openGraph: article
      ? { ...shared, type: "article", ...article }
      : { ...shared, type: "website" },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: ["/opengraph-image"],
    },
  };
}
