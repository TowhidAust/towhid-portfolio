import type { Project } from "@/types";
import { cn } from "@/lib/utils";

/** Abstract illustrations of each product idea. These are not screenshots. */
const covers: Record<Project["cover"], React.ReactNode> = {
  cloud: (
    <>
      {[
        { x: 60, heights: [54, 82, 66, 104], fill: "fill-layer-frontend" },
        { x: 160, heights: [88, 70, 112, 92], fill: "fill-layer-backend" },
        { x: 260, heights: [40, 58, 50, 76], fill: "fill-layer-cloud" },
      ].map(({ x, heights, fill }) =>
        heights.map((height, i) => (
          <rect
            key={`${x}-${i}`}
            x={x + i * 20}
            y={165 - height}
            width="14"
            height={height}
            rx="2"
            className={fill}
            opacity={0.4 + i * 0.2}
          />
        )),
      )}
      <path d="M40 165H360" className="stroke-border" strokeWidth="2" />
      <path
        d="M67 96 127 58 167 74 227 60 267 118 327 84"
        className="stroke-foreground"
        strokeWidth="2"
        fill="none"
        strokeLinejoin="round"
      />
    </>
  ),
  table: (
    <>
      <rect
        x="50"
        y="35"
        width="300"
        height="24"
        rx="4"
        className="fill-layer-data"
        opacity="0.35"
      />
      {[0, 1, 2, 3].map((row) => (
        <g key={row} transform={`translate(0 ${70 + row * 27})`}>
          <rect
            x="50"
            width="80"
            height="10"
            rx="3"
            className="fill-foreground"
            opacity="0.35"
          />
          <rect
            x="150"
            width="50"
            height="10"
            rx="3"
            className="fill-foreground"
            opacity="0.18"
          />
          <rect
            x="220"
            width="40"
            height="10"
            rx="3"
            className="fill-foreground"
            opacity="0.18"
          />
          <rect
            x="280"
            width={[62, 38, 70, 50][row]}
            height="10"
            rx="3"
            className="fill-layer-data"
          />
          <path d="M50 18.5H350" className="stroke-border" />
        </g>
      ))}
    </>
  ),
  classroom: (
    <>
      <rect
        x="50"
        y="35"
        width="180"
        height="130"
        rx="8"
        className="fill-layer-frontend"
        opacity="0.2"
      />
      <circle cx="140" cy="88" r="20" className="fill-layer-frontend" />
      <path
        d="M100 150c4-26 20-34 40-34s36 8 40 34Z"
        className="fill-layer-frontend"
      />
      {[0, 1, 2, 3].map((row) => (
        <g key={row} transform={`translate(255 ${44 + row * 31})`}>
          <circle
            cx="8"
            cy="8"
            r="7"
            strokeWidth="2"
            className={cn(
              row === 2
                ? "fill-layer-backend stroke-layer-backend"
                : "fill-none stroke-muted-foreground",
            )}
          />
          <rect
            x="26"
            y="3"
            width={[70, 52, 64, 44][row]}
            height="10"
            rx="3"
            className="fill-foreground"
            opacity="0.25"
          />
        </g>
      ))}
    </>
  ),
  scan: (
    <>
      {[70, 50, 30].map((r, i) => (
        <circle
          key={r}
          cx="200"
          cy="100"
          r={r}
          fill="none"
          strokeWidth="2"
          className="stroke-layer-security"
          opacity={0.35 + i * 0.25}
        />
      ))}
      <circle cx="200" cy="100" r="10" className="fill-layer-security" />
      <path
        d="M110 50V30h20M290 50V30h-20M110 150v20h20M290 150v20h-20"
        fill="none"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="stroke-foreground"
      />
    </>
  ),
};

export function ProjectCover({
  cover,
  className,
}: {
  cover: Project["cover"];
  className?: string;
}) {
  return (
    <div className={cn("overflow-hidden bg-secondary/60", className)}>
      <svg
        viewBox="0 0 400 200"
        aria-hidden
        className="h-full w-full transition-transform duration-300 group-hover:scale-[1.03]"
      >
        {covers[cover]}
      </svg>
    </div>
  );
}
