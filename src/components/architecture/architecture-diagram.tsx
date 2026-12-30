import { layerStyles } from "@/lib/layers";
import { cn } from "@/lib/utils";
import type { DiagramLayer } from "@/types";

/** Layered system diagram in plain HTML: responsive, themed and readable by screen readers. */
export function ArchitectureDiagram({
  layers,
  label,
}: {
  layers: DiagramLayer[];
  label: string;
}) {
  return (
    <ol aria-label={label} className="w-full max-w-2xl">
      {layers.map(({ label: name, layer, nodes, connection }, index) => (
        <li key={name}>
          <div
            className={cn(
              "grid gap-3 rounded-xl border p-4 sm:grid-cols-[8.5rem_1fr] sm:items-center",
              layerStyles[layer].border,
              layerStyles[layer].soft,
            )}
          >
            <p className={cn("font-medium", layerStyles[layer].text)}>{name}</p>
            <ul className="flex flex-wrap gap-2">
              {nodes.map((node) => (
                <li
                  key={node}
                  className="rounded-md border bg-card px-3 py-1.5 text-sm"
                >
                  {node}
                </li>
              ))}
            </ul>
          </div>
          {index < layers.length - 1 && (
            <div className="flex h-11 items-center gap-3 pl-8 text-sm text-muted-foreground">
              <svg viewBox="0 0 10 44" aria-hidden className="h-full w-2.5">
                <path
                  d="M5 0v40M1 35l4 6 4-6"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                />
              </svg>
              {connection}
            </div>
          )}
        </li>
      ))}
    </ol>
  );
}
