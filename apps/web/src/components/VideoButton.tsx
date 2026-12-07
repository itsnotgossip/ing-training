"use client";

import { useState, type ReactNode } from "react";
import { site } from "@/lib/site";
import { Button } from "./Button";
import { ArrowRight } from "./Icons";
import { Modal } from "./Modal";

// A button that opens the "how the training works" video in a pop-up.
export function VideoButton({ children, className, ariaLabel }: { children: ReactNode; className?: string; ariaLabel?: string }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button type="button" onClick={() => setOpen(true)} aria-label={ariaLabel} className={className}>
        {children}
      </button>
      {open && (
        <Modal title="How the It's Not Gossip training works" onClose={() => setOpen(false)}>
          <div className="overflow-hidden rounded-3xl bg-black shadow-[0_40px_90px_rgba(0,0,0,.4)]">
            <video src="/video/how-the-training-works.mp4" poster="/images/training-video-poster.jpg" controls autoPlay playsInline className="block aspect-video w-full" />
          </div>
          <div className="mt-5 flex justify-center">
            <Button href={site.trainingUrl}>Start free training <ArrowRight /></Button>
          </div>
        </Modal>
      )}
    </>
  );
}
