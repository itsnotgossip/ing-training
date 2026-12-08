"use client";

import { useEffect } from "react";

// Where Quick exit sends people: an ordinary-looking website, the same as on
// the main website.
const EXIT_URL = "https://www.bbc.co.uk/weather";

// Leaves the site straight away, matching the button on the main website.
// location.replace() means the Back button won't bring someone back here.
// Pressing Escape twice quickly does the same.
export function QuickExit() {
  useEffect(() => {
    let last = 0;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      const now = Date.now();
      if (now - last < 600) window.location.replace(EXIT_URL);
      last = now;
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <a
      href={EXIT_URL}
      onClick={(e) => {
        e.preventDefault();
        window.location.replace(EXIT_URL);
      }}
      aria-label="Quick exit: leave this site now"
      className="fixed bottom-4 right-4 z-[90] inline-flex items-center gap-2.5 rounded-full bg-ink py-3.5 pl-4 pr-[22px] text-base font-black text-white no-underline shadow-[0_14px_36px_rgba(46,33,64,.35),0_0_0_3px_rgba(255,255,255,.9)] transition-transform hover:-translate-y-0.5 hover:text-white sm:bottom-6 sm:right-6 print:hidden"
    >
      <span className="flex h-[30px] w-[30px] flex-none items-center justify-center rounded-full bg-pink-bright text-ink-deep">
        <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
          <path d="M18 6 6 18M6 6l12 12" />
        </svg>
      </span>
      Quick exit
    </a>
  );
}
