"use client";

import { useId, useState, type ReactNode } from "react";
import { ChevronDown } from "./Icons";

// A footer column. On phones its heading folds the links open and shut; from
// the sm breakpoint up the links always show and the heading is just a heading.
export function FooterColumn({ title, children }: { title: string; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  return (
    <div className="border-b border-white/15 last:border-b-0 sm:border-0">
      <h2 className="m-0 text-base font-black text-white sm:mb-4">
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls={id}
          className="flex w-full items-center justify-between py-4 text-left font-black text-white sm:pointer-events-none sm:py-0"
        >
          {title}
          <ChevronDown size={14} className={`transition-transform duration-300 sm:hidden ${open ? "rotate-180" : ""}`} />
        </button>
      </h2>
      <div id={id} className={`flex-col gap-2.5 pb-5 text-[15px] sm:flex sm:pb-0 ${open ? "flex" : "hidden"}`}>
        {children}
      </div>
    </div>
  );
}
