import type { CaseStudyKey, Project } from "@/types";

/** Case study sections in reading order. Sections without content are hidden in production. */
export const caseStudySections: { key: CaseStudyKey; title: string }[] = [
  { key: "problem", title: "Business problem" },
  { key: "objectives", title: "Project objectives" },
  { key: "frontend", title: "Frontend architecture" },
  { key: "backend", title: "Backend architecture" },
  { key: "database", title: "Database design" },
  { key: "api", title: "API design and integration" },
  { key: "auth", title: "Authentication and authorization" },
  { key: "challenges", title: "Technical challenges" },
  { key: "solutions", title: "Engineering solutions" },
  { key: "performance", title: "Performance optimization" },
  { key: "results", title: "Results and lessons learned" },
];

export const projects: Project[] = [
  {
    slug: "multicloud",
    title: "Multicloud",
    category: "Cloud Cost Management",
    types: ["Cloud Applications", "Dashboards & Analytics"],
    description:
      "A cloud cost management and exploration platform supporting multiple cloud providers, including AWS, GCP, and Huawei Cloud.",
    role: "Frontend development",
    contributions: [
      "Frontend development",
      "Dashboard implementation",
      "API integration",
      "UI improvements",
      "Performance optimization",
    ],
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "TanStack Query"],
    cover: "cloud",
    architecture: [
      {
        label: "Interface",
        layer: "frontend",
        nodes: ["Next.js", "TypeScript", "Tailwind CSS"],
        connection: "reads through",
      },
      {
        label: "Server state",
        layer: "frontend",
        nodes: ["TanStack Query"],
        connection: "requests",
      },
      {
        label: "API",
        layer: "backend",
        nodes: ["Platform API"],
        connection: "covers",
      },
      {
        label: "Cloud providers",
        layer: "cloud",
        nodes: ["AWS", "GCP", "Huawei Cloud"],
      },
    ],
    caseStudy: {
      frontend: {
        paragraphs: [
          "The interface is built with Next.js and TypeScript, styled with Tailwind CSS. TanStack Query manages the data that comes from the API.",
        ],
      },
      api: {
        paragraphs: [
          "The dashboards integrate with the platform API to present cost data for the supported cloud providers.",
        ],
      },
    },
  },
  {
    slug: "strossle-marketplace",
    title: "Strossle Marketplace",
    category: "AdTech",
    types: ["Dashboards & Analytics"],
    description:
      "An advertising marketplace with complex data tables, dynamic cost calculations, and interactive dashboards.",
    role: "Frontend development",
    contributions: [
      "Data table interfaces",
      "Dashboard features",
      "Dynamic calculations",
      "Bug fixes",
      "Frontend performance improvements",
    ],
    technologies: ["Vue.js", "JavaScript"],
    cover: "table",
    caseStudy: {
      frontend: {
        paragraphs: [
          "The marketplace interface is built with Vue.js and JavaScript. It centers on complex data tables and dashboards whose cost figures are calculated dynamically.",
        ],
      },
    },
  },
  {
    slug: "edutechs",
    title: "Edutechs",
    category: "EdTech",
    types: ["Cloud Applications"],
    description:
      "An educational management platform supporting online classes, live examinations, MCQ evaluation, and automated assessments.",
    role: "Frontend development",
    contributions: [
      "Frontend development",
      "Integration with educational platform services",
    ],
    technologies: ["React.js", "Firebase", "OpenVidu"],
    cover: "classroom",
    architecture: [
      {
        label: "Interface",
        layer: "frontend",
        nodes: ["React.js"],
        connection: "integrates with",
      },
      {
        label: "Platform services",
        layer: "cloud",
        nodes: ["Firebase", "OpenVidu"],
      },
    ],
    caseStudy: {
      frontend: {
        paragraphs: [
          "The React.js application brings online classes, live examinations and assessments into one interface, and integrates with Firebase and OpenVidu.",
        ],
      },
    },
  },
  {
    slug: "hudcheckerna",
    title: "HudCheckerNa",
    category: "Healthcare",
    types: [],
    description: "A skin health assessment and evaluation application.",
    role: "Frontend development",
    contributions: ["Frontend application development"],
    technologies: ["React.js"],
    cover: "scan",
    caseStudy: {},
  },
];

export const getProject = (slug: string) =>
  projects.find((project) => project.slug === slug);
