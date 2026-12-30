import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";
import { profile } from "@/data/profile";

export const alt = siteConfig.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** The request trace from the hero, one bar per layer. */
const bars = [
  { left: 0, width: 1040, color: "#68b7f2" },
  { left: 125, width: 190, color: "#f093a2" },
  { left: 230, width: 690, color: "#f1b265" },
  { left: 375, width: 310, color: "#6fd0a7" },
  { left: 600, width: 250, color: "#bfa5ef" },
];

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 80,
        background: "#0d151d",
        color: "#ebf0f4",
      }}
    >
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div style={{ display: "flex", fontSize: 96, letterSpacing: -3 }}>
          {profile.name}
        </div>
        <div style={{ display: "flex", fontSize: 44, color: "#a7b2bd" }}>
          {profile.title}
        </div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
        {bars.map(({ left, width, color }) => (
          <div
            key={color}
            style={{
              display: "flex",
              marginLeft: left,
              width,
              height: 24,
              borderRadius: 6,
              background: color,
            }}
          />
        ))}
      </div>
    </div>,
    size,
  );
}
