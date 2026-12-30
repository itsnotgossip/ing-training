"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { site } from "@/lib/site";
import { BubbleTail } from "./BubbleTail";
import { Button } from "./Button";
import { ArrowRight, Award, Clock, Gift } from "./Icons";

const tabs = ["I work in a salon", "I'm worried about myself", "I'm worried about someone"];

// "What best describes you?" tabs, used on the homepage and Get Support.
// onSupportPage drops the "All support options" button, which would only
// link back to the page it is on.
export function PathwayTabs({ initial = 0, onSupportPage = false }: { initial?: number; onSupportPage?: boolean }) {
  const [tab, setTab] = useState(initial);
  // Which way the new content slides in: from the right when moving to a tab
  // further along, from the left when going back.
  const [dir, setDir] = useState(1);
  const choose = (i: number) => {
    if (i === tab) return;
    setDir(i > tab ? 1 : -1);
    setTab(i);
  };
  // The panel eases to the height of each tab's content instead of jumping.
  const inner = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState<number | null>(null);
  useEffect(() => {
    const el = inner.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setHeight(el.offsetHeight));
    ro.observe(el);
    return () => ro.disconnect();
  }, [tab]);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const [pill, setPill] = useState<{ left: number; top: number; width: number; height: number } | null>(null);

  // The purple pill slides behind whichever tab is selected. It is measured
  // from the buttons, and again on resize because the tabs can wrap on phones.
  useLayoutEffect(() => {
    const measure = () => {
      const b = buttons.current[tab];
      if (b) setPill({ left: b.offsetLeft, top: b.offsetTop, width: b.offsetWidth, height: b.offsetHeight });
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [tab]);

  return (
    <div>
      <div role="tablist" aria-label="Choose what describes you" className="relative mx-auto mb-8 flex w-fit max-w-full flex-wrap justify-center gap-2 rounded-[28px] bg-lilac p-2 sm:rounded-full">
        <span
          aria-hidden="true"
          className={`absolute rounded-full bg-purple shadow-[0_8px_20px_rgba(126,99,156,.3)] transition-[left,top,width,height] duration-[450ms] ease-[cubic-bezier(.65,0,.25,1)] ${pill ? "" : "hidden"}`}
          style={pill ?? undefined}
        />
        {tabs.map((label, i) => (
          <button
            key={label}
            ref={(el) => { buttons.current[i] = el; }}
            type="button"
            role="tab"
            id={`pathway-tab-${i}`}
            aria-selected={tab === i}
            aria-controls={`pathway-panel-${i}`}
            onClick={() => choose(i)}
            className={`relative cursor-pointer rounded-full border-0 px-6 py-3.5 text-base font-extrabold transition-[background-color,color] duration-300 ease-out ${tab === i ? `text-white ${pill ? "bg-transparent" : "bg-purple"}` : "bg-transparent text-purple-dark hover:bg-white/60"}`}
          >
            {label}
          </button>
        ))}
      </div>

      <div role="tabpanel" id={`pathway-panel-${tab}`} aria-labelledby={`pathway-tab-${tab}`} className="rounded-[36px] border-2 border-line bg-white p-[clamp(28px,4vw,56px)] shadow-[0_24px_60px_rgba(69,51,87,.08)]">
        {/* The negative margin and padding leave room for button shadows,
            which the height animation would otherwise clip. */}
        <div className="-m-5 overflow-hidden p-5 transition-[height] duration-500 ease-[cubic-bezier(.65,0,.25,1)]" style={height === null ? undefined : { height: height + 40 }}>
        <div ref={inner} key={tab} className="tab-in grid items-center gap-12 [grid-template-columns:repeat(auto-fit,minmax(min(300px,100%),1fr))]" style={{ ["--from" as string]: `${dir * 28}px` }}>
          {tab === 1 && (
            <>
              <div>
                <h3 className="m-0 mb-4 text-[32px] font-black leading-tight text-ink">You&apos;re not alone, and it&apos;s not your fault</h3>
                <p className="m-0 mb-7 text-lg leading-[1.55]">Specialist services can talk things through with you in confidence, whenever you&apos;re ready. In immediate danger? Call 999. If you&apos;re calling from a mobile and can&apos;t speak, press 55 when prompted to be put through to the police.</p>
                <div className="flex flex-wrap gap-3">
                  <Button href="/get-support/im-worried-about-myself/" variant="purple">Find support near you</Button>
                  {!onSupportPage && <Button href="/get-support/" variant="lilac">All support options</Button>}
                </div>
              </div>
              <div className="rounded-[28px] bg-ink p-8 text-white">
                <p className="m-0 mb-1.5 text-sm font-extrabold uppercase tracking-[.06em] text-pink-pale">Free, 24/7, confidential</p>
                <p className="m-0 mb-1 text-lg font-bold">{site.helpline.name}</p>
                <a href={`tel:${site.helpline.tel}`} className="mb-[18px] block text-[40px] font-black tracking-[-0.01em] text-white no-underline hover:text-pink-pale">{site.helpline.number}</a>
                <p className="m-0 text-[15px] leading-relaxed text-lilac-200">Use the Quick exit button on any page to leave this site straight away.</p>
              </div>
            </>
          )}
          {tab === 2 && (
            <>
              <div>
                <h3 className="m-0 mb-4 text-[32px] font-black leading-tight text-ink">Helping someone you care about</h3>
                <p className="m-0 mb-7 text-lg leading-[1.55]">You don&apos;t need to have all the answers. Listening without judgement and knowing where to point them can mean more than you think.</p>
                <Button href="/get-support/worried-about-someone/" variant="purple">How to help someone</Button>
              </div>
              <ol className="m-0 grid list-none gap-3 p-0">
                {["Notice the signs", "Listen and believe them", "Share where to get help"].map((s, i) => (
                  <li key={s} className="flex items-center gap-3.5 rounded-[20px] bg-lilac px-5 py-[18px] text-[17px] font-bold text-ink">
                    <span className="flex h-9 w-9 flex-none items-center justify-center rounded-full bg-white font-black text-purple">{i + 1}</span>
                    {s}
                  </li>
                ))}
              </ol>
            </>
          )}
          {tab === 0 && (
            <>
              <div>
                <h3 className="m-0 mb-4 text-[32px] font-black leading-tight text-ink">Your clients already trust you</h3>
                <p className="m-0 mb-7 text-lg leading-[1.55]">Our free online training helps hairdressers, barbers, beauty therapists and nail technicians recognise the signs and respond safely. No intervening, just listening and signposting.</p>
                <div className="flex flex-wrap gap-3">
                  <Button href={site.trainingUrl}>Start free training <ArrowRight /></Button>
                  <Button href="/get-support/salon-professionals/" variant="lilac">If a client opens up</Button>
                </div>
              </div>
              {/* A short salon conversation: what the training helps you say. */}
              <div className="flex flex-col gap-4 pb-1">
                <figure className="relative m-0 mr-10 self-start rounded-[26px] bg-lilac px-6 pb-5 pt-4 text-ink sm:mr-16">
                  <figcaption className="mb-1 text-xs font-extrabold uppercase tracking-[.08em] text-purple">Your client</figcaption>
                  <p className="m-0 text-[17px] font-bold leading-snug">Things have been really hard at home lately, to be honest.</p>
                  <BubbleTail className="text-lilac" />
                </figure>
                <figure className="relative m-0 ml-10 mt-5 self-end rounded-[26px] bg-ink px-6 pb-5 pt-4 text-white shadow-[0_18px_40px_rgba(69,51,87,.22)] sm:ml-16">
                  <figcaption className="mb-1 text-xs font-extrabold uppercase tracking-[.08em] text-pink-pale">You, after the training</figcaption>
                  <p className="m-0 text-[17px] font-bold leading-snug">I&apos;m really glad you told me. Take your time, I&apos;m listening.</p>
                  <BubbleTail className="left-auto right-14 -scale-x-100 text-ink" />
                </figure>
                <ul className="m-0 mt-6 flex list-none flex-wrap gap-2 p-0">
                  {[
                    { icon: <Clock size={16} />, label: "Around 20 minutes" },
                    { icon: <Gift size={16} />, label: "Free" },
                    { icon: <Award size={16} />, label: "Certificate", pink: true },
                  ].map((c) => (
                    <li key={c.label} className={`inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-sm font-extrabold ${c.pink ? "bg-blush text-pink" : "bg-lilac text-purple-dark"}`}>
                      {c.icon}
                      {c.label}
                    </li>
                  ))}
                </ul>
              </div>
            </>
          )}
        </div>
        </div>
      </div>
    </div>
  );
}
