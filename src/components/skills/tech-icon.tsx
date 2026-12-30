import {
  BoxesIcon,
  CloudIcon,
  CodeIcon,
  DatabaseIcon,
  ShieldCheckIcon,
  WorkflowIcon,
  type LucideIcon,
} from "lucide-react";
import {
  siAntdesign,
  siCss,
  siDocker,
  siExpress,
  siFirebase,
  siGit,
  siGithub,
  siHtml5,
  siJavascript,
  siJsonwebtokens,
  siLinux,
  siMongodb,
  siMui,
  siMysql,
  siNestjs,
  siNextdotjs,
  siNodedotjs,
  siNpm,
  siPnpm,
  siPostgresql,
  siPostman,
  siReact,
  siReacthookform,
  siReactquery,
  siRedux,
  siShadcnui,
  siSwagger,
  siTailwindcss,
  siTypescript,
  siVuedotjs,
} from "simple-icons";
import type { Layer } from "@/types";

const brandIcons: Record<string, { path: string }> = {
  JavaScript: siJavascript,
  TypeScript: siTypescript,
  HTML5: siHtml5,
  CSS3: siCss,
  "React.js": siReact,
  "Next.js": siNextdotjs,
  "Vue.js": siVuedotjs,
  "Redux Toolkit": siRedux,
  "RTK Query": siRedux,
  "TanStack Query": siReactquery,
  "React Hook Form": siReacthookform,
  "Tailwind CSS": siTailwindcss,
  "Material UI": siMui,
  "Ant Design": siAntdesign,
  "shadcn/ui": siShadcnui,
  "Node.js": siNodedotjs,
  NestJS: siNestjs,
  "Express.js": siExpress,
  MySQL: siMysql,
  MongoDB: siMongodb,
  PostgreSQL: siPostgresql,
  "Firebase Firestore": siFirebase,
  Firebase: siFirebase,
  "Firebase Authentication": siFirebase,
  Docker: siDocker,
  "Docker Compose": siDocker,
  JWT: siJsonwebtokens,
  Git: siGit,
  GitHub: siGithub,
  Postman: siPostman,
  npm: siNpm,
  pnpm: siPnpm,
  Linux: siLinux,
  "Swagger / OpenAPI": siSwagger,
};

/** Used for concepts and for brands without a freely available icon. */
const layerIcons: Record<Layer, LucideIcon> = {
  frontend: BoxesIcon,
  backend: WorkflowIcon,
  data: DatabaseIcon,
  cloud: CloudIcon,
  security: ShieldCheckIcon,
  tools: CodeIcon,
};

export function TechIcon({
  name,
  layer,
  className,
}: {
  name: string;
  layer: Layer;
  className?: string;
}) {
  const brand = brandIcons[name];
  if (brand) {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden
        className={className}
      >
        <path d={brand.path} />
      </svg>
    );
  }
  const Icon = layerIcons[layer];
  return <Icon aria-hidden className={className} />;
}
