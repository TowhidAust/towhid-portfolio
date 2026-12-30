"use client";

import { useState, type ReactNode } from "react";
import { FilterButton } from "@/components/ui/filter-button";
import { cn } from "@/lib/utils";
import type { SkillFilter } from "@/types";

type SkillExplorerProps = {
  filters: { id: SkillFilter; label: string }[];
  groups: {
    id: string;
    filters: SkillFilter[];
    wide: boolean;
    card: ReactNode;
  }[];
};

export function SkillExplorer({ filters, groups }: SkillExplorerProps) {
  const [filter, setFilter] = useState<SkillFilter | null>(null);
  return (
    <>
      <div
        role="group"
        aria-label="Filter technologies"
        className="mb-8 flex flex-wrap gap-2"
      >
        <FilterButton active={filter === null} onClick={() => setFilter(null)}>
          All
        </FilterButton>
        {filters.map(({ id, label }) => (
          <FilterButton
            key={id}
            active={filter === id}
            onClick={() => setFilter(id)}
          >
            {label}
          </FilterButton>
        ))}
      </div>
      <div className="grid gap-4 lg:grid-cols-5">
        {groups.map((group) => (
          <div
            key={group.id}
            hidden={filter !== null && !group.filters.includes(filter)}
            className={cn(
              filter !== null
                ? "lg:col-span-5"
                : group.wide
                  ? "lg:col-span-3"
                  : "lg:col-span-2",
            )}
          >
            {group.card}
          </div>
        ))}
      </div>
    </>
  );
}
