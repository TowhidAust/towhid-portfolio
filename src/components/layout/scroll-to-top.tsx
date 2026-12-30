"use client";

import { ArrowUpIcon } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";

export function ScrollToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const update = () => setVisible(window.scrollY > window.innerHeight);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  if (!visible) return null;
  return (
    <Button
      variant="secondary"
      aria-label="Scroll to top"
      className="fixed right-4 bottom-4 z-30 size-11 border-border shadow-lg print:hidden"
      onClick={() => window.scrollTo({ top: 0 })}
    >
      <ArrowUpIcon className="size-5" />
    </Button>
  );
}
