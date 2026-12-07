"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { Close } from "./Icons";

// The site's pop-up: a dark backdrop, a white title and close button, and the
// content below. It is rendered straight into <body> so that animated
// (transformed) parents can't trap it inside a card.
export function Modal({ title, onClose, children, width = "max-w-[1040px]" }: { title: string; onClose: () => void; children: ReactNode; width?: string }) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const close = useRef(onClose);
  close.current = onClose;

  useEffect(() => {
    const trigger = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close.current();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      trigger?.focus();
    };
  }, []);

  return createPortal(
    <div role="dialog" aria-modal="true" aria-label={title} className="fade-in fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto p-6">
      <button type="button" aria-label="Close" tabIndex={-1} onClick={onClose} className="fixed inset-0 cursor-pointer border-0 bg-[rgba(46,33,64,.82)]" />
      <div className={`rise relative my-auto w-full ${width}`}>
        <div className="mb-3.5 flex items-center justify-between gap-4 text-white">
          <p className="m-0 text-lg font-black">{title}</p>
          <button ref={closeRef} type="button" onClick={onClose} aria-label="Close" className="flex h-12 w-12 flex-none cursor-pointer items-center justify-center rounded-full border-0 bg-white text-ink transition-colors hover:bg-pink-pale">
            <Close size={18} strokeWidth={2.8} />
          </button>
        </div>
        {children}
      </div>
    </div>,
    document.body,
  );
}
