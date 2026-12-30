"use client";

import { useState } from "react";
import { layerStyles } from "@/lib/layers";
import { cn } from "@/lib/utils";
import type { Layer } from "@/types";

type Span = {
  label: string;
  layer: Layer;
  /** Position on the timeline, in percent. Illustrative, not measured. */
  start: number;
  width: number;
  text: string;
  tech: string[];
};

const spans: Span[] = [
  {
    label: "Interface",
    layer: "frontend",
    start: 0,
    width: 100,
    text: "The page people see: fast to load, clear to use, typed end to end.",
    tech: ["React.js", "Next.js", "Vue.js", "Tailwind CSS"],
  },
  {
    label: "Auth",
    layer: "security",
    start: 12,
    width: 18,
    text: "Who is asking, and what they are allowed to do.",
    tech: ["JWT", "Sessions", "Firebase Authentication", "RBAC"],
  },
  {
    label: "API",
    layer: "backend",
    start: 22,
    width: 66,
    text: "Validation, business rules and a predictable REST contract.",
    tech: ["Node.js", "NestJS", "Express.js", "WebSocket"],
  },
  {
    label: "Database",
    layer: "data",
    start: 36,
    width: 30,
    text: "Well-modeled data and queries that hold up as tables grow.",
    tech: ["MySQL", "MongoDB", "PostgreSQL", "Firestore"],
  },
  {
    label: "Cloud",
    layer: "cloud",
    start: 58,
    width: 24,
    text: "File storage, containers and the environment it all runs in.",
    tech: ["AWS", "Amazon S3", "Docker", "Firebase"],
  },
];

export function RequestTrace() {
  const [selected, setSelected] = useState(0);
  const span = spans[selected];
  return (
    <div className="overflow-hidden rounded-2xl border bg-card">
      <p className="border-b px-5 py-3.5 text-sm font-medium">
        One request, every layer
      </p>
      <div className="p-2 sm:p-3">
        {spans.map((item, index) => {
          const active = index === selected;
          return (
            <button
              key={item.label}
              type="button"
              aria-pressed={active}
              onClick={() => setSelected(index)}
              onMouseEnter={() => setSelected(index)}
              className={cn(
                "grid min-h-11 w-full grid-cols-[5.5rem_1fr] items-center gap-3 rounded-lg px-2 text-left text-sm transition-colors sm:min-h-12 sm:px-3",
                active && "bg-secondary",
              )}
            >
              <span
                className={cn("font-mono", !active && "text-muted-foreground")}
              >
                {item.label}
              </span>
              <span aria-hidden className="block">
                <span
                  className={cn(
                    "trace-bar block h-3 rounded-sm transition-opacity",
                    layerStyles[item.layer].bg,
                    !active && "opacity-45",
                  )}
                  style={
                    {
                      marginLeft: `${item.start}%`,
                      width: `${item.width}%`,
                      "--index": index,
                    } as React.CSSProperties
                  }
                />
              </span>
            </button>
          );
        })}
      </div>
      <div className="min-h-36 border-t px-5 py-4" aria-live="polite">
        <p className="text-pretty">{span.text}</p>
        <p
          className={cn(
            "mt-2 font-mono text-sm leading-relaxed",
            layerStyles[span.layer].text,
          )}
        >
          {span.tech.join(", ")}
        </p>
      </div>
    </div>
  );
}
