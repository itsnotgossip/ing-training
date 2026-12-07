"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { site } from "@/lib/site";
import { Button } from "./Button";
import { ArrowRight } from "./Icons";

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
                <p className="m-0 mb-7 text-lg leading-[1.55]">Specialist services can talk things through with you in confidence, whenever you&apos;re ready. If you&apos;re in danger right now, call 999. If you can&apos;t speak, press 55.</p>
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
              <div className="grid grid-cols-2 gap-3">
                {[
                  ["20", "minutes, online", "pink"],
                  ["£0", "free for salons", "purple"],
                  ["Any", "device, any time", "purple"],
                  ["1", "certificate to display", "pink"],
                ].map(([n, l, c]) => (
                  <div key={l} className={`rounded-[20px] p-[22px] ${c === "pink" ? "bg-blush" : "bg-lilac"}`}>
                    <p className={`m-0 text-[30px] font-black ${c === "pink" ? "text-pink" : "text-purple"}`}>{n}</p>
                    <p className="m-0 mt-1 text-[15px] font-bold">{l}</p>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
        </div>
      </div>
    </div>
  );
}
