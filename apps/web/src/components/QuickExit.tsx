"use client";

import { useEffect } from "react";
import { site } from "@/lib/site";
import { Close } from "./Icons";

// Leaves the site straight away. location.replace() means the Back button
// won't bring someone back here. Pressing Escape twice quickly does the same.
export function QuickExit() {
  useEffect(() => {
    let last = 0;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      const now = Date.now();
      if (now - last < 600) window.location.replace(site.quickExitUrl);
      last = now;
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <a
      href={site.quickExitUrl}
      onClick={(e) => {
        e.preventDefault();
        window.location.replace(site.quickExitUrl);
      }}
      aria-label="Quick exit: leave this site now"
      className="fixed bottom-4 right-4 z-[90] inline-flex items-center gap-2.5 rounded-full bg-ink py-3.5 pl-4 pr-[22px] text-base font-black text-white no-underline shadow-[0_14px_36px_rgba(46,33,64,.35),0_0_0_3px_rgba(255,255,255,.9)] transition-transform hover:-translate-y-0.5 hover:text-white sm:bottom-6 sm:right-6"
    >
      <span className="flex h-[30px] w-[30px] flex-none items-center justify-center rounded-full bg-pink-bright text-ink-deep">
        <Close />
      </span>
      Quick exit
    </a>
  );
}
