import { profile } from "@/data/profile";

export const siteConfig = {
  name: profile.name,
  title: `${profile.name} | ${profile.title}`,
  description: `Portfolio of ${profile.name}, a ${profile.title} with ${profile.yearsOfExperience} years of experience across frontend, backend, APIs and databases.`,
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
} as const;
