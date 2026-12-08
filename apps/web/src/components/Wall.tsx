import Image from "next/image";
import type { ReactNode } from "react";
import type { Wall, WallSalon } from "@/lib/content";
import { Button, Eyebrow, HeartPill } from "./Button";
import { ArrowRight, Award, Chat, Comb, HandMirror, Heart, Lipstick, NailPolish, Plus, Scissors, Sparkle } from "./Icons";
import { Container } from "./Sections";
import { JoinActions, JoinSteps, JoinWallButton } from "./WallJoin";

// Colours for salons without a logo yet: their initials on one of these.
const tints = [
  "bg-purple text-white",
  "bg-pink text-white",
  "bg-ink text-white",
  "bg-pink-pale text-pink",
  "bg-lilac-200 text-purple-dark",
  "bg-purple-dark text-white",
];
const initials = (name: string) =>
  name
    .replace(/^the\s+/i, "")
    .split(/[\s&]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join("");

// A salon's logo, or its initials in a coloured circle until it sends one.
export function SalonLogo({ salon, index, size, className = "" }: { salon: WallSalon; index: number; size: number; className?: string }) {
  if (salon.logo)
    return <Image src={salon.logo} alt="" width={size} height={size} className={`h-full w-full rounded-full object-cover ${className}`} />;
  return (
    <span className={`flex h-full w-full items-center justify-center rounded-full font-black tracking-[-0.02em] ${tints[index % tints.length]} ${className}`} style={{ fontSize: Math.round(size / 2.8) }}>
      {initials(salon.name)}
    </span>
  );
}

const pointIcons: Record<string, ReactNode> = {
  award: <Award size={22} />,
  chat: <Chat size={22} />,
  heart: <Heart size={22} />,
};

// "What it is": the page's words beside three short cards.
export function WallAbout({ wall }: { wall: Wall }) {
  return (
    <section className="px-6 py-24">
      <Container className="grid items-center gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-20">
        <div>
          <Eyebrow>What it is</Eyebrow>
          <h2 className="m-0 mb-6 text-[clamp(32px,3.4vw,44px)] font-black leading-[1.1] tracking-[-0.01em] text-ink">{wall.aboutHeading}</h2>
          <div className="text-lg leading-[1.6] [&_p]:m-0 [&_p+p]:mt-4 [&_strong]:text-ink" dangerouslySetInnerHTML={{ __html: wall.html }} />
        </div>
        <ul className="m-0 flex list-none flex-col gap-4 p-0">
          {wall.points.map((p) => (
            <li key={p.title} className="flex items-start gap-5 rounded-3xl bg-lilac p-6">
              <span className="flex h-12 w-12 flex-none items-center justify-center rounded-full bg-white text-pink">{pointIcons[p.icon] ?? <Heart size={22} />}</span>
              <span className="flex flex-col gap-1">
                <span className="text-lg font-extrabold leading-snug text-ink">{p.title}</span>
                <span className="text-base leading-[1.5]">{p.text}</span>
              </span>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

function SalonCard({ salon, index }: { salon: WallSalon; index: number }) {
  const detail = [salon.type, salon.town].filter(Boolean).join(" · ");
  return (
    <li className="flex flex-col items-center rounded-[28px] bg-white px-6 pb-7 pt-8 text-center shadow-[0_14px_36px_rgba(69,51,87,.07)]">
      <span className="mb-5 flex aspect-square w-full max-w-[168px] items-center justify-center overflow-hidden rounded-full border border-line bg-white p-1.5 shadow-[0_10px_24px_rgba(69,51,87,.10)]">
        <SalonLogo salon={salon} index={index} size={168} />
      </span>
      <h3 className="m-0 text-lg font-extrabold leading-snug text-ink">{salon.name}</h3>
      {detail && <span className="mt-1 text-[15px] font-bold text-muted">{detail}</span>}
      {salon.quote && <p className="m-0 mt-4 text-base leading-[1.5]">“{salon.quote}”</p>}
      {salon.url && (
        <a href={salon.url} target="_blank" rel="noopener noreferrer" className="mt-auto inline-flex items-center gap-1.5 pt-4 text-[15px] font-extrabold no-underline">
          {salon.url.includes("instagram.com") ? "See them on Instagram" : salon.url.includes("facebook.com") ? "See them on Facebook" : "Visit their website"} <ArrowRight size={14} />
        </a>
      )}
    </li>
  );
}

// Every salon on the Wall, then a bar inviting the next one.
export function SalonGrid({ wall }: { wall: Wall }) {
  return (
    <section id="salons" className="scroll-mt-[100px] bg-lilac px-6 py-24">
      <Container>
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-[640px]">
            <Eyebrow>On the wall</Eyebrow>
            <h2 className="m-0 text-[clamp(32px,3.4vw,44px)] font-black leading-[1.1] tracking-[-0.01em] text-ink">Salons standing with us</h2>
          </div>
          <p className="m-0 rounded-full bg-white px-5 py-2.5 text-[15px] font-extrabold text-purple">
            {wall.salons.length} salons and counting
          </p>
        </div>
        <ul className="m-0 grid list-none gap-5 p-0 [grid-template-columns:repeat(auto-fill,minmax(min(240px,100%),1fr))]">
          {wall.salons.map((s, i) => (
            <SalonCard key={s.name} salon={s} index={i} />
          ))}
        </ul>
        <div className="mt-5 flex flex-wrap items-center justify-between gap-5 rounded-[28px] border-2 border-dashed border-lilac-300 px-7 py-6">
          <div className="flex items-center gap-4">
            <span className="flex h-14 w-14 flex-none items-center justify-center rounded-full bg-white text-pink">
              <Plus size={22} />
            </span>
            <span className="flex flex-col">
              <span className="text-lg font-extrabold text-ink">Your salon here</span>
              <span className="text-[15px]">Send us your logo and we’ll add you to the Wall.</span>
            </span>
          </div>
          <JoinWallButton join={wall.join} variant="pink" />
        </div>
      </Container>
    </section>
  );
}

// How to join, laid out on the page (the same steps as the pop-up).
export function JoinSection({ wall }: { wall: Wall }) {
  const { join } = wall;
  return (
    <section id="join" className="scroll-mt-[100px] px-6 py-24">
      <Container className="grid items-start gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-20">
        <div className="lg:sticky lg:top-[124px]">
          <Eyebrow>How to join</Eyebrow>
          <h2 className="m-0 mb-5 text-[clamp(32px,3.4vw,44px)] font-black leading-[1.1] tracking-[-0.01em] text-ink">{join.heading}</h2>
          <p className="m-0 mb-8 text-lg leading-[1.6]">{join.text}</p>
          <JoinActions />
        </div>
        <div>
          <div className="rounded-[32px] bg-lilac p-5 md:p-6">
            <JoinSteps steps={join.steps} />
          </div>
          <p className="m-0 mt-5 rounded-3xl bg-blush px-6 py-5 text-base font-bold leading-snug text-ink">{join.next}</p>
          <p className="m-0 mt-8 text-[22px] font-extrabold leading-[1.4] text-purple">{join.outro}</p>
        </div>
      </Container>
    </section>
  );
}

// Floating salon logos around the Wall of Solidarity panel. Salons on the Wall
// fill the first bubbles; soft placeholders fill the rest.
const bubbles: [left: number, top: number, size: number, opacity: number, drift: 1 | 2 | 3, dur: number, delay: number, mobile: boolean, pink?: boolean][] = [
  [3, 8, 120, 1, 1, 14, 0, true], [86, 6, 104, 0.85, 2, 15, -1, true, true], [6, 52, 140, 0.9, 3, 16, -8, true],
  [88, 40, 128, 1, 1, 17, -5, true], [29, 86, 110, 0.85, 1, 15, -9, false], [66, 84, 120, 0.9, 3, 15, -6, false],
  [17, 30, 84, 0.7, 2, 17, -4, false], [74, 22, 76, 0.6, 3, 18, -7, false],
  [19, 74, 96, 0.6, 1, 19, -2, false, true], [4, 82, 72, 0.5, 2, 13, -6, false], [24, 6, 70, 0.55, 3, 18, -3, false],
  [73, 62, 92, 0.7, 2, 14, -3, false], [87, 74, 80, 0.55, 3, 19, -10, false, true],
  [68, 4, 64, 0.5, 1, 16, -12, false], [44, 2, 60, 0.4, 2, 20, -2, false], [52, 90, 66, 0.45, 1, 18, -8, false, true],
];

// Empty bubbles show a salon icon, a different one each time round, until
// more salons join and their logos take the place.
const placeholderIcons = [Scissors, Comb, NailPolish, Lipstick, HandMirror, Sparkle, Heart];
function PlaceholderIcon({ index, size }: { index: number; size: number }) {
  const Icon = placeholderIcons[index % placeholderIcons.length];
  return <Icon size={size} className="text-lilac-300" />;
}

// The Wall of Solidarity panel: the banner of the Wall page (hero), and a
// section near the end of the homepage.
export function WallSection({ wall, hero = false }: { wall: Wall; hero?: boolean }) {
  const Heading = hero ? "h1" : "h2";
  return (
    <section className={hero ? "px-6 pt-6" : "px-6 pt-[120px]"}>
      <div className={`relative mx-auto flex items-center justify-center overflow-hidden rounded-[48px] bg-lilac px-6 py-24 ${hero ? "min-h-[640px]" : "min-h-[680px]"}`}>
        <div aria-hidden="true" className="absolute inset-0">
          {bubbles.map(([left, top, size, opacity, drift, dur, delay, mobile, pink], i) => {
            const salon = wall.salons[i];
            return (
              <div key={i} className={`wall-logo drift${drift} absolute ${mobile ? "" : "max-sm:hidden"}`} style={{ left: `${left}%`, top: `${top}%`, width: size, height: size, opacity: salon ? 1 : opacity, animationDuration: `${dur}s`, animationDelay: `${delay}s` }}>
                <div className={`flex h-full w-full flex-col items-center justify-center gap-1 overflow-hidden rounded-full text-center font-extrabold leading-[1.1] text-[#9a8cb0] shadow-[0_14px_36px_rgba(69,51,87,.10)] ${pink ? "bg-blush" : "bg-white"} ${salon ? (salon.logo ? "p-1.5" : "p-[7%]") : ""}`} style={{ fontSize: Math.max(10, Math.round(size / 9.5)) }}>
                  {salon ? (
                    <SalonLogo salon={salon} index={i} size={size} />
                  ) : (
                    <PlaceholderIcon index={i} size={Math.round(size / 2.2)} />
                  )}
                </div>
              </div>
            );
          })}
        </div>
        <div aria-hidden="true" className="absolute left-1/2 top-1/2 h-[520px] w-[720px] max-w-full -translate-x-1/2 -translate-y-1/2 rounded-full bg-lilac blur-[30px]" />
        <div className="relative max-w-[560px] text-center">
          <HeartPill>{wall.eyebrow}</HeartPill>
          <Heading className="m-0 mb-5 text-[clamp(38px,4.6vw,60px)] font-black leading-[1.02] tracking-[-0.02em] text-ink">
            {hero ? wall.title : "Join the Wall of Solidarity"}
          </Heading>
          <div className="mb-8 text-[19px] leading-[1.5] [&_p]:m-0 [&_p+p]:mt-[.8em] [&_strong]:font-extrabold [&_strong]:text-ink" dangerouslySetInnerHTML={{ __html: wall.introHtml }} />
          <div className="flex flex-wrap justify-center gap-3">
            <JoinWallButton join={wall.join} />
            <Button href={hero ? "#salons" : "/wall-of-solidarity/#salons"} variant="white">See the salons</Button>
          </div>
        </div>
      </div>
    </section>
  );
}
