import type { Experience } from "@/types";

export const experiences: Experience[] = [
  {
    company: "Vivasoft",
    role: "Senior Software Engineer",
    // TODO: startDate, endDate, employmentType, location, achievements
    summary:
      "Full-stack web development across product interfaces, backend services and the APIs and databases that connect them.",
    responsibilities: [
      "Build and maintain web application features from interface to backend service.",
      "Integrate frontend applications with REST APIs and databases.",
      "Collaborate with engineering teams on design, implementation and delivery.",
    ],
    contributions: [
      {
        area: "Frontend development",
        layer: "frontend",
        text: "Application interfaces built with React.js, Next.js and Vue.js.",
      },
      {
        area: "Backend development",
        layer: "backend",
        text: "Server-side services built with Node.js and NestJS.",
      },
      {
        area: "API integration",
        layer: "backend",
        text: "Connecting product interfaces to backend and platform services.",
      },
      {
        area: "Database integration",
        layer: "data",
        text: "Application data stored and queried through MySQL, MongoDB and Firebase.",
      },
      {
        area: "Application architecture",
        layer: "tools",
        text: "Modular structure and reusable components that stay maintainable.",
      },
      {
        area: "Performance optimization",
        layer: "tools",
        text: "Improving how applications load, render and respond.",
      },
    ],
    achievements: [],
    technologies: [
      "TypeScript",
      "React.js",
      "Next.js",
      "Vue.js",
      "Node.js",
      "NestJS",
      "MySQL",
      "MongoDB",
      "Firebase",
    ],
  },
];
