"use client";

import type { ReactNode } from "react";
import { chooseArea } from "./Support";

// A button that shows one area's services in the directory further down the
// page (the section with id "services") and scrolls there.
export function AreaButton({ area, className, children }: { area: string; className?: string; children: ReactNode }) {
  return (
    <a
      href="#services"
      className={className}
      onClick={(e) => {
        e.preventDefault();
        chooseArea(area);
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        document.getElementById("services")?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
      }}
    >
      {children}
    </a>
  );
}
