"use client";

import { useEffect, useRef, useState } from "react";
import { Award, Check, Clock } from "./Icons";

const steps = ["The different forms", "Let's clear a few things up", "What might you notice?", "Responding with compassion"];

// A looping demo of the training module: a cursor ticks off each step, the
// progress bar grows, and the certificate unlocks at the end. People who ask
// their device for reduced motion see a still card instead.
export function ModulePreview() {
  const [done, setDone] = useState(2);
  const [cursor, setCursor] = useState<{ x: number; y: number; press: boolean; show: boolean }>({ x: 0, y: 0, press: false, show: false });
  const card = useRef<HTMLDivElement>(null);
  const targets = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let cancelled = false;
    const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));
    const pointAt = (el: HTMLElement | null | undefined, press = false) => {
      if (!el || !card.current) return;
      const c = card.current.getBoundingClientRect();
      const r = el.getBoundingClientRect();
      setCursor({ x: r.left - c.left + r.width / 2 - 4, y: r.top - c.top + r.height / 2 - 2, press, show: true });
    };

    (async () => {
      while (!cancelled) {
        setDone(0);
        setCursor((c) => ({ ...c, show: false }));
        await wait(1200);
        for (let i = 0; i < steps.length && !cancelled; i++) {
          pointAt(targets.current[i]);
          await wait(900);
          pointAt(targets.current[i], true);
          await wait(180);
          if (cancelled) return;
          setDone(i + 1);
          pointAt(targets.current[i]);
          await wait(800);
        }
        pointAt(targets.current[steps.length]);
        await wait(1000);
        setCursor((c) => ({ ...c, show: false }));
        await wait(2600);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const pct = Math.round((done / steps.length) * 100);
  const complete = done === steps.length;

  return (
    <div ref={card} className="relative mx-auto box-border w-full max-w-[500px] rounded-[28px] bg-white p-8 shadow-[0_30px_70px_rgba(40,25,60,.35)]">
      <div className="mb-5 flex items-center justify-between">
        <span className="rounded-full bg-lilac px-3 py-1.5 text-[13px] font-extrabold text-purple-dark">Module 1</span>
        <span className="inline-flex items-center gap-1.5 text-sm font-bold text-muted"><Clock />20 minutes</span>
      </div>
      <h3 className="m-0 mb-2 text-2xl font-black leading-tight text-ink">Recognising domestic abuse and responding with compassion</h3>
      <p className="m-0 mb-6 text-[15px] text-muted">Turning everyday salon conversations into lifelines</p>
      <div className="mb-2 flex justify-between text-sm font-extrabold">
        <span className="text-ink">Your progress</span>
        <span key={pct} className="tick-pop text-pink">{pct}%</span>
      </div>
      <div className="mb-6 h-2.5 overflow-hidden rounded-full bg-lilac">
        <div className="h-full rounded-full bg-pink-bright transition-[width] duration-700 ease-[cubic-bezier(.2,.8,.2,1)]" style={{ width: `${pct}%` }} />
      </div>
      <ul className="m-0 mb-6 flex list-none flex-col gap-2.5 p-0">
        {steps.map((s, i) => {
          const isDone = i < done;
          const isCurrent = i === done;
          return (
            <li key={s} className={`-mx-3 flex items-center gap-3 rounded-[14px] px-3 py-1 text-[15px] transition-colors duration-300 ${isCurrent ? "bg-blush py-2.5 font-extrabold text-ink" : isDone ? "font-bold" : "font-bold text-muted"}`}>
              <span ref={(el) => { targets.current[i] = el; }} className={`flex h-[26px] w-[26px] flex-none items-center justify-center rounded-full transition-colors duration-300 ${isDone ? "bg-purple text-white" : isCurrent ? "border-[2.5px] border-pink-bright" : "border-2 border-lilac-200"}`}>
                {isDone && <span className="tick-pop flex"><Check /></span>}
              </span>
              {s}
            </li>
          );
        })}
      </ul>
      <div ref={(el) => { targets.current[steps.length] = el; }} className={`flex items-center gap-3.5 rounded-[18px] px-4 py-3.5 transition-all duration-500 ${complete ? "scale-[1.02] bg-blush shadow-[0_10px_30px_rgba(169,77,136,.18)]" : "bg-lilac"}`}>
        <Award size={30} strokeWidth={2} className={`transition-colors duration-500 ${complete ? "text-pink" : "text-purple"}`} />
        <p className="m-0 text-sm leading-snug">
          <strong className="text-ink">{complete ? "Certificate unlocked!" : "Certificate on completion"}</strong>
          <br />For you and your salon to display
        </p>
      </div>

      {/* Demo cursor */}
      <svg
        aria-hidden="true"
        width="26"
        height="26"
        viewBox="0 0 24 24"
        className="pointer-events-none absolute left-0 top-0 drop-shadow-[0_4px_6px_rgba(46,33,64,.35)] transition-[transform,opacity] duration-700 ease-[cubic-bezier(.45,0,.2,1)]"
        style={{ transform: `translate(${cursor.x}px, ${cursor.y}px) scale(${cursor.press ? 0.82 : 1})`, opacity: cursor.show ? 1 : 0 }}
      >
        <path d="M4 2.5 19.5 11l-6.6 1.8-3 6.4z" fill="#2e2140" stroke="#fff" strokeWidth="1.6" strokeLinejoin="round" />
      </svg>
    </div>
  );
}
