"use client";

import { AnimatePresence, LazyMotion, MotionConfig } from "motion/react";
import * as m from "motion/react-m";
import { useState, type ReactNode } from "react";
import { FilterButton } from "@/components/ui/filter-button";
import type { ProjectType } from "@/types";

const loadFeatures = () =>
  import("@/lib/motion-features").then((module) => module.default);

type GalleryItem = { id: string; types: ProjectType[]; card: ReactNode };

/** Cards are rendered on the server and passed in; only filtering runs here. */
export function ProjectGallery({ items }: { items: GalleryItem[] }) {
  const [filter, setFilter] = useState<ProjectType | null>(null);
  const types = [...new Set(items.flatMap((item) => item.types))];
  const visible = items.filter(
    (item) => filter === null || item.types.includes(filter),
  );

  return (
    <LazyMotion features={loadFeatures} strict>
      <MotionConfig
        reducedMotion="user"
        transition={{ duration: 0.25, ease: "easeOut" }}
      >
        <div
          role="group"
          aria-label="Filter projects by type"
          className="mb-8 flex flex-wrap gap-2"
        >
          <FilterButton
            active={filter === null}
            onClick={() => setFilter(null)}
          >
            All
          </FilterButton>
          {types.map((type) => (
            <FilterButton
              key={type}
              active={filter === type}
              onClick={() => setFilter(type)}
            >
              {type}
            </FilterButton>
          ))}
        </div>
        <ul className="grid gap-5 md:grid-cols-2">
          <AnimatePresence initial={false} mode="popLayout">
            {visible.map(({ id, card }) => (
              <m.li
                key={id}
                layout
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
              >
                {card}
              </m.li>
            ))}
          </AnimatePresence>
        </ul>
        <p className="sr-only" role="status">
          {visible.length} projects shown
        </p>
      </MotionConfig>
    </LazyMotion>
  );
}
