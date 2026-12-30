import type { Profile } from "@/types";

/**
 * Optional fields that are left out show a marked placeholder in development
 * and are hidden in production. Fill them in here as you confirm them:
 * careerInterests, photo, email, resumePdf, links.linkedin
 */
export const profile: Profile = {
  name: "Towhid",
  title: "Full-Stack Software Engineer",
  company: "Vivasoft",
  location: "Bangladesh",
  yearsOfExperience: "6+",
  headline: "Building scalable digital products, from frontend to backend.",
  intro:
    "Full-Stack Software Engineer specializing in JavaScript ecosystems, modern frontend frameworks, backend architecture, API development, and database-driven applications.",
  summary: [
    "I am a Full-Stack Software Engineer with professional experience designing and developing modern, scalable, and high-performance web applications.",
    "My expertise spans frontend development, backend engineering, API development, database design, application architecture, and cloud-based solutions.",
    "I enjoy solving complex engineering problems, building maintainable software architectures, improving application performance, and delivering reliable digital products.",
  ],
  philosophy: [
    {
      title: "Understand the problem first",
      text: "Trace the issue through the interface, the API and the data before choosing where to fix it.",
    },
    {
      title: "Keep the architecture maintainable",
      text: "Clear modules, typed boundaries and reusable components, so the next change is easier than the last.",
    },
    {
      title: "Treat performance as a feature",
      text: "Look at rendering, network and queries together, because users feel the total.",
    },
  ],
  expertise: [
    {
      layer: "frontend",
      title: "Frontend engineering",
      text: "Responsive interfaces, dashboards and complex data tables with React.js, Next.js, Vue.js and TypeScript.",
    },
    {
      layer: "backend",
      title: "Backend engineering",
      text: "REST APIs, authentication, real-time features and scheduled jobs with Node.js, NestJS and Express.js.",
    },
    {
      layer: "data",
      title: "Databases and infrastructure",
      text: "Data modeling and query optimization across MySQL, MongoDB and PostgreSQL, with Firebase, AWS and Docker.",
    },
  ],
  coreStack: [
    "TypeScript",
    "React.js",
    "Next.js",
    "Node.js",
    "NestJS",
    "MySQL",
  ],
  links: { github: "https://github.com/TowhidAust" },
  github: {
    username: "TowhidAust",
    featuredRepos: [
      "groundly-frontend",
      "groundly-backend",
      "moto-booking-app",
      "bike-hub-frontend",
      "bike-hub-backend",
      "StrativQuizApp",
    ],
  },
};
