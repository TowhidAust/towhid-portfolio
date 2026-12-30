import type { ReactNode } from "react";

/** Remounts on navigation, which replays the short page transition. */
export default function Template({ children }: { children: ReactNode }) {
  return <div className="page-enter">{children}</div>;
}
