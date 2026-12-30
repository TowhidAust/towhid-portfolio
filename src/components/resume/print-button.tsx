"use client";

import { DownloadIcon } from "lucide-react";
import { Button } from "@/components/ui/button";

export function PrintButton() {
  return (
    <Button className="h-11 px-5" onClick={() => window.print()}>
      <DownloadIcon aria-hidden />
      Save as PDF or print
    </Button>
  );
}
