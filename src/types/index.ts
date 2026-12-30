/** The part of a system something belongs to. Drives color across the site. */
export type Layer =
  "frontend" | "backend" | "data" | "cloud" | "security" | "tools";

export type NavItem = {
  label: string;
  href: "/" | `/${string}`;
  /** Homepage section that marks this item active while in view. */
  sectionId: string;
  /** Route prefix that marks this item active on its own pages. */
  route?: `/${string}`;
};

export type Profile = {
  name: string;
  title: string;
  company: string;
  location: string;
  yearsOfExperience: string;
  headline: string;
  intro: string;
  summary: string[];
  philosophy: { title: string; text: string }[];
  expertise: { layer: Layer; title: string; text: string }[];
  coreStack: string[];
  /** Fields below are optional: leave undefined until known. */
  careerInterests?: string;
  photo?: string;
  email?: string;
  /** Path to a PDF in /public, for example "/resume.pdf". */
  resumePdf?: string;
  links: { github: string; linkedin?: string };
  github: { username: string; featuredRepos: string[] };
};

export type SkillFilter =
  "frontend" | "backend" | "database" | "cloud" | "tools";

export type Skill = { name: string; description?: string };

export type SkillGroup = {
  id: string;
  title: string;
  layer: Layer;
  filters: SkillFilter[];
  skills: Skill[];
};

export type Experience = {
  company: string;
  role: string;
  logo?: string;
  /** For example "Jan 2022". */
  startDate?: string;
  /** For example "Dec 2024" or "Present". */
  endDate?: string;
  employmentType?: string;
  location?: string;
  summary: string;
  responsibilities: string[];
  contributions: { area: string; layer: Layer; text: string }[];
  achievements: string[];
  technologies: string[];
};

export type DiagramLayer = {
  label: string;
  layer: Layer;
  nodes: string[];
  /** What travels from this layer to the next one. */
  connection?: string;
};

export type ProjectType =
  | "Full-Stack Applications"
  | "SaaS Platforms"
  | "Enterprise Applications"
  | "Cloud Applications"
  | "Dashboards & Analytics"
  | "Backend Systems"
  | "Personal Projects";

export type CaseStudySection = { paragraphs?: string[]; points?: string[] };

export type CaseStudyKey =
  | "problem"
  | "objectives"
  | "frontend"
  | "backend"
  | "database"
  | "api"
  | "auth"
  | "challenges"
  | "solutions"
  | "performance"
  | "results";

export type Project = {
  slug: string;
  title: string;
  category: string;
  types: ProjectType[];
  description: string;
  role: string;
  contributions: string[];
  technologies: string[];
  cover: "cloud" | "table" | "classroom" | "scan";
  liveUrl?: string;
  repoUrl?: string;
  screenshots?: { src: string; alt: string; width: number; height: number }[];
  architecture?: DiagramLayer[];
  caseStudy: Partial<Record<CaseStudyKey, CaseStudySection>>;
};

export type Education = {
  institution: string;
  degree: string;
  department?: string;
  graduationYear?: string;
  achievements?: string[];
};

export type Achievement = {
  title: string;
  kind:
    | "Milestone"
    | "Recognition"
    | "Promotion"
    | "Certification"
    | "Award"
    | "Open source";
  issuer?: string;
  date?: string;
  description?: string;
  url?: string;
};
