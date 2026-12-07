"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Award, Check, Clock } from "./Icons";

const steps = ["The different forms", "Let's clear a few things up", "What might you notice?", "Responding with compassion"];
const confettiColours = ["#d479b2", "#7e639c", "#f0c3e0", "#a94d88", "#c9bcd9", "#2e9d6b"];

type Piece = { dx: number; dy: number; r: number; c: string; w: number; d: number };
const makeConfetti = (): Piece[] =>
  Array.from({ length: 34 }, (_, i) => {
    const angle = (i / 34) * Math.PI * 2 + Math.random() * 0.4;
    const dist = 90 + Math.random() * 130;
    return { dx: Math.cos(angle) * dist, dy: Math.sin(angle) * dist * 0.75 - 40, r: Math.random() * 540 - 270, c: confettiColours[i % confettiColours.length], w: 6 + Math.random() * 5, d: Math.random() * 0.12 };
  });

// A looping demo of the training module: a cursor ticks off each step, the
// progress bar grows, then it clicks the certificate, which flies in with a
// burst of confetti. People who ask their device for reduced motion see a
// still card instead.
export function ModulePreview() {
  const [done, setDone] = useState(2);
  const [cert, setCert] = useState<"hidden" | "in" | "out">("hidden");
  const [confetti, setConfetti] = useState<Piece[] | null>(null);
  const [cursor, setCursor] = useState({ x: 0, y: 0, press: false, show: false });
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
    const click = async (el: HTMLElement | null | undefined) => {
      pointAt(el);
      await wait(900);
      pointAt(el, true);
      await wait(180);
      pointAt(el);
    };

    (async () => {
      while (!cancelled) {
        setDone(0);
        await wait(1200);
        for (let i = 0; i < steps.length && !cancelled; i++) {
          await click(targets.current[i]);
          setDone(i + 1);
          await wait(700);
        }
        if (cancelled) return;
        await click(targets.current[steps.length]);
        setCert("in");
        setConfetti(makeConfetti());
        await wait(300);
        setCursor((c) => ({ ...c, show: false }));
        await wait(3200);
        setCert("out");
        await wait(500);
        setCert("hidden");
        setConfetti(null);
        await wait(600);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const pct = Math.round((done / steps.length) * 100);
  const complete = done === steps.length;

  return (
    <div ref={card} className="relative isolate mx-auto box-border w-full max-w-[500px] rounded-[28px] bg-white p-8 shadow-[0_30px_70px_rgba(40,25,60,.35)]">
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
      <div className="mb-5 h-2.5 overflow-hidden rounded-full bg-lilac">
        <div className="h-full rounded-full bg-pink-bright transition-[width] duration-700 ease-[cubic-bezier(.2,.8,.2,1)]" style={{ width: `${pct}%` }} />
      </div>
      <ul className="m-0 mb-5 flex list-none flex-col gap-1 p-0">
        {steps.map((s, i) => {
          const isDone = i < done;
          const isCurrent = i === done;
          return (
            <li key={s} className={`-mx-3 flex h-11 items-center gap-3 rounded-[14px] px-3 text-[15px] font-bold transition-colors duration-300 ${isCurrent ? "bg-blush text-ink" : isDone ? "bg-transparent" : "bg-transparent text-muted"}`}>
              <span ref={(el) => { targets.current[i] = el; }} className={`flex h-[26px] w-[26px] flex-none items-center justify-center rounded-full transition-colors duration-300 ${isDone ? "bg-purple text-white" : isCurrent ? "border-[2.5px] border-pink-bright" : "border-2 border-lilac-200"}`}>
                {isDone && <span className="tick-pop"><Check /></span>}
              </span>
              {s}
            </li>
          );
        })}
      </ul>
      <div ref={(el) => { targets.current[steps.length] = el; }} className={`flex items-center gap-3.5 rounded-[18px] px-4 py-3.5 transition-colors duration-500 ${complete ? "bg-blush" : "bg-lilac"}`}>
        <Award size={30} strokeWidth={2} className={`flex-none transition-colors duration-500 ${complete ? "text-pink" : "text-purple"}`} />
        <p className="m-0 text-sm leading-snug">
          <strong className="text-ink">{complete ? "Certificate ready to download" : "Certificate on completion"}</strong>
          <br />For you and your salon to display
        </p>
      </div>

      {/* Dark purple wash behind the certificate, as on the site's pop-ups */}
      <div aria-hidden="true" className={`pointer-events-none absolute inset-0 z-[5] rounded-[28px] bg-[rgba(46,33,64,.78)] transition-opacity duration-500 ${cert === "in" ? "opacity-100" : "opacity-0"}`} />

      {/* Example certificate that flies in over the card */}
      {cert !== "hidden" && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center">
          <div className={`${cert === "in" ? "cert-in" : "cert-out"} w-[88%] rounded-lg bg-white p-2 shadow-[0_30px_60px_rgba(46,33,64,.35)]`}>
            <div className="rounded-[5px] border-2 border-purple p-[3px]">
              <div className="flex flex-col items-center rounded-[3px] border border-purple px-5 py-5 text-center">
                <Image src="/images/logo.png" alt="" width={565} height={493} className="mb-2 h-9 w-auto" />
                <p className="m-0 text-[17px] font-black text-purple">Certificate of Completion</p>
                <p className="m-0 mt-2 text-[10px] text-body">This certifies that</p>
                <p className="m-0 mt-0.5 border-b-2 border-pink-pale px-4 pb-1 text-xl font-black text-pink">Your name here</p>
                <p className="m-0 mt-2.5 text-[11px] font-extrabold leading-snug text-purple-dark">Recognising domestic abuse and responding with compassion</p>
                <p className="m-0 mt-1.5 text-[10px] text-muted">It&apos;s Not Gossip training</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {confetti && (
        <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/2 z-20">
          {confetti.map((p, i) => (
            <span
              key={i}
              className="confetti absolute block rounded-[2px]"
              style={{ width: p.w, height: p.w * 0.45, background: p.c, animationDelay: `${p.d}s`, ["--dx" as string]: `${p.dx}px`, ["--mx" as string]: `${p.dx * 0.85}px`, ["--dy" as string]: `${p.dy}px`, ["--ey" as string]: `${p.dy + 140}px`, ["--r" as string]: `${p.r}deg`, ["--mr" as string]: `${p.r / 2}deg` }}
            />
          ))}
        </div>
      )}

      {/* Demo cursor */}
      <svg
        aria-hidden="true"
        width="26"
        height="26"
        viewBox="0 0 24 24"
        className="pointer-events-none absolute left-0 top-0 z-30 drop-shadow-[0_4px_6px_rgba(46,33,64,.35)] transition-[transform,opacity] duration-700 ease-[cubic-bezier(.45,0,.2,1)]"
        style={{ transform: `translate(${cursor.x}px, ${cursor.y}px) scale(${cursor.press ? 0.82 : 1})`, opacity: cursor.show ? 1 : 0 }}
      >
        <path d="M4 2.5 19.5 11l-6.6 1.8-3 6.4z" fill="#2e2140" stroke="#fff" strokeWidth="1.6" strokeLinejoin="round" />
      </svg>
    </div>
  );
}
