import type { Layer } from "@/types";

/** Full class names, so Tailwind can find them at build time. */
export const layerStyles: Record<
  Layer,
  { text: string; bg: string; border: string; soft: string }
> = {
  frontend: {
    text: "text-layer-frontend",
    bg: "bg-layer-frontend",
    border: "border-layer-frontend/50",
    soft: "bg-layer-frontend/10",
  },
  backend: {
    text: "text-layer-backend",
    bg: "bg-layer-backend",
    border: "border-layer-backend/50",
    soft: "bg-layer-backend/10",
  },
  data: {
    text: "text-layer-data",
    bg: "bg-layer-data",
    border: "border-layer-data/50",
    soft: "bg-layer-data/10",
  },
  cloud: {
    text: "text-layer-cloud",
    bg: "bg-layer-cloud",
    border: "border-layer-cloud/50",
    soft: "bg-layer-cloud/10",
  },
  security: {
    text: "text-layer-security",
    bg: "bg-layer-security",
    border: "border-layer-security/50",
    soft: "bg-layer-security/10",
  },
  tools: {
    text: "text-layer-tools",
    bg: "bg-layer-tools",
    border: "border-layer-tools/50",
    soft: "bg-layer-tools/10",
  },
};
