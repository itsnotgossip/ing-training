"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { site } from "@/lib/site";
import { Close } from "./Icons";

// A button that opens the "how the training works" video in a pop-up. The
// pop-up is rendered straight into <body>: the buttons sit inside animated
// (transformed) cards, which would otherwise trap it inside the card.
export function VideoButton({ children, className, ariaLabel }: { children: ReactNode; className?: string; ariaLabel?: string }) {
  const [open, setOpen] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      triggerRef.current?.focus();
    };
  }, [open]);

  return (
    <>
      <button ref={triggerRef} type="button" onClick={() => setOpen(true)} aria-label={ariaLabel} className={className}>
        {children}
      </button>
      {open && createPortal(
        <div role="dialog" aria-modal="true" aria-label="How the training works" className="fade-in fixed inset-0 z-[100] flex items-center justify-center p-6">
          <button type="button" aria-label="Close video" tabIndex={-1} onClick={() => setOpen(false)} className="absolute inset-0 cursor-pointer border-0 bg-[rgba(46,33,64,.82)]" />
          <div className="rise relative w-full max-w-[1040px]">
            <div className="mb-3.5 flex items-center justify-between text-white">
              <p className="m-0 text-lg font-black">How the It&apos;s Not Gossip training works</p>
              <button ref={closeRef} type="button" onClick={() => setOpen(false)} aria-label="Close video" className="flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border-0 bg-white text-ink">
                <Close size={18} strokeWidth={2.8} />
              </button>
            </div>
            <div className="overflow-hidden rounded-3xl bg-black shadow-[0_40px_90px_rgba(0,0,0,.4)]">
              <video src="/video/how-the-training-works.mp4" poster="/images/training-video-poster.jpg" controls autoPlay playsInline className="block aspect-video w-full" />
            </div>
            <div className="mt-5 flex justify-center">
              <a href={site.trainingUrl} className="rounded-full bg-pink-bright px-[26px] py-3.5 text-base font-black text-ink-deep no-underline hover:text-ink-deep">Start free training</a>
            </div>
          </div>
        </div>,
        document.body,
      )}
    </>
  );
}
