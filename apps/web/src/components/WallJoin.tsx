"use client";

import { useState } from "react";
import type { WallJoin } from "@/lib/content";
import { site } from "@/lib/site";
import { buttonBase, buttonStyles } from "./Button";
import { ArrowRight, Check, Mail } from "./Icons";
import { Modal } from "./Modal";

const subject = "Add my salon to the Wall of Solidarity";
const body = [
  "Salon name:",
  "Town:",
  "Website or Instagram (optional):",
  "Why we're supporting It's Not Gossip (optional):",
  "",
  "Please remember to attach your logo.",
].join("\n");
export const joinMailto = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

// The numbered "what to send" list, used on the Wall page and in the pop-up.
export function JoinSteps({ steps, compact = false }: { steps: WallJoin["steps"]; compact?: boolean }) {
  return (
    <ol className={`m-0 flex list-none flex-col p-0 ${compact ? "gap-3" : "gap-4"}`}>
      {steps.map((s, i) => (
        <li key={s.title} className={`flex items-start gap-4 rounded-3xl ${compact ? "bg-lilac p-4" : "bg-white p-5 shadow-[0_14px_36px_rgba(69,51,87,.07)]"}`}>
          <span className="flex h-10 w-10 flex-none items-center justify-center rounded-full bg-pink text-lg font-black text-white">{i + 1}</span>
          <span className="flex flex-col gap-0.5 pt-1">
            <span className="text-[17px] font-extrabold leading-snug text-ink">{s.title}</span>
            <span className="text-[15px] leading-snug">{s.text}</span>
          </span>
        </li>
      ))}
    </ol>
  );
}

// Email button plus "copy the address", for people whose email app doesn't
// open from a link (common on shared salon computers).
export function JoinActions() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      window.location.href = joinMailto;
    }
  };
  return (
    <div className="flex flex-wrap items-center gap-3">
      <a href={joinMailto} className={`${buttonBase} ${buttonStyles.pink}`}>
        <Mail size={18} /> Email us <ArrowRight />
      </a>
      <button type="button" onClick={copy} className={`${buttonBase} ${buttonStyles.lilac} cursor-pointer border-0`} aria-live="polite">
        {copied ? <><Check size={16} /> Copied</> : <>Copy {site.email}</>}
      </button>
    </div>
  );
}

// "Add your salon": opens a pop-up explaining what to send and how.
export function JoinWallButton({ join, variant = "purple", label = "Add your salon" }: { join: WallJoin; variant?: keyof typeof buttonStyles; label?: string }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className={`${buttonBase} ${buttonStyles[variant]} cursor-pointer border-0`}>
        {label} <ArrowRight />
      </button>
      {open && (
        <Modal title="Join the Wall of Solidarity" onClose={() => setOpen(false)} width="max-w-[640px]">
          <div className="rounded-[32px] bg-white p-7 shadow-[0_40px_90px_rgba(0,0,0,.3)] md:p-10">
            <h2 className="m-0 mb-3 text-[clamp(26px,3vw,34px)] font-black leading-[1.1] tracking-[-0.01em] text-ink">{join.heading}</h2>
            <p className="m-0 mb-6 text-[17px] leading-[1.5]">{join.text}</p>
            <JoinSteps steps={join.steps} compact />
            <p className="m-0 my-6 rounded-2xl bg-blush px-5 py-4 text-[15px] font-bold leading-snug text-ink">{join.next}</p>
            <JoinActions />
          </div>
        </Modal>
      )}
    </>
  );
}
