import Image from "next/image";
import type { ReactNode } from "react";
import { BubbleTail } from "@/components/BubbleTail";
import { Button, Eyebrow, HeartPill } from "@/components/Button";
import { Award, Chat, Gift, Heart, Users } from "@/components/Icons";
import { TeamGrid } from "@/components/TeamGrid";
import { Container, PageBanner, StatsSection } from "@/components/Sections";
import { getPage, getTeam } from "@/lib/content";
import { pageMetadata } from "@/lib/meta";
import { goals, site } from "@/lib/site";

const page = () => getPage("about");
export const metadata = pageMetadata(page(), "/about/");

type Part = { title: string; html: string };

// The words below <!-- end intro --> in content/pages/about.md, split at each
// ### heading. Each heading has its own section on the page; a heading this
// page doesn't know shows as plain text near the end, so nothing goes missing.
function splitByHeading(html: string): Part[] {
  return html
    .split(/<h3[^>]*>/)
    .slice(1)
    .map((chunk) => {
      const [title, ...rest] = chunk.split("</h3>");
      return { title: title.trim(), html: rest.join("</h3>").trim() };
    });
}

const paragraphs = (html: string) => html.match(/<p>[\s\S]*?<\/p>/g) ?? [];

const H2 = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
  <h2 className={`m-0 text-[clamp(32px,3.4vw,44px)] font-black leading-[1.1] tracking-[-0.01em] text-ink ${className}`}>{children}</h2>
);

const Prose = ({ html, className = "" }: { html: string; className?: string }) => (
  <div className={`text-lg leading-[1.6] [&_p]:m-0 [&_p+p]:mt-4 ${className}`} dangerouslySetInnerHTML={{ __html: html }} />
);

export default function About() {
  const p = page();
  const team = getTeam();
  const parts = splitByHeading(p.html);
  const used = new Set<string>();
  const take = (name: string) => {
    const part = parts.find((x) => x.title.toLowerCase() === name);
    if (part) used.add(part.title);
    return part;
  };
  const story = take("our story");
  const vision = take("our vision");
  const mission = take("our mission");
  const approach = take("our approach");
  const future = take("our future plans");
  const beyond = take("beyond the salon");
  const join = take("join us");
  const others = parts.filter((x) => !used.has(x.title));
  const [approachLead, ...approachPoints] = approach ? paragraphs(approach.html) : [];

  return (
    <>
      <PageBanner eyebrow={p.eyebrow} title={p.title} introHtml={p.introHtml} image={p.image} imagePosition={p.imagePosition} />

      {/* Our story, beside a photo from the launch */}
      {story && (
        <section className="px-6 py-24">
          <Container className="grid items-center gap-14 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-20">
            <div className="relative mx-auto w-full max-w-[440px] pb-8">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[40px] bg-lilac">
                <Image src="/images/content/ing-launch-becky-1000x1333.jpeg" alt="Becky speaking at the It’s Not Gossip launch night" fill sizes="(max-width: 1024px) 90vw, 440px" className="object-cover object-[70%_center]" />
              </div>
              <div className="absolute -right-3 bottom-0 rounded-[24px_24px_24px_6px] bg-purple px-6 py-5 text-white shadow-[0_18px_44px_rgba(69,51,87,.26)] sm:-right-8">
                <p className="m-0 text-sm font-extrabold uppercase tracking-[.08em] text-lilac">Launched</p>
                <p className="m-0 text-[28px] font-black leading-tight">March 2025</p>
              </div>
            </div>
            <div>
              <Eyebrow>How it started</Eyebrow>
              <H2 className="mb-6">{story.title}</H2>
              <Prose html={story.html} />
            </div>
          </Container>
        </section>
      )}

      {/* Vision and mission, as two speech bubbles */}
      {(vision || mission) && (
        <section className="bg-lilac px-6 py-24">
          <Container>
            <div className="mb-12 max-w-[720px]">
              <Eyebrow>Why we exist</Eyebrow>
              <H2>Safe, supported and understood</H2>
            </div>
            <div className="grid gap-x-6 gap-y-14 pb-8 lg:grid-cols-2">
              {vision && (
                <div className="relative rounded-[32px] bg-white p-9 md:p-11">
                  <span className="mb-6 flex h-14 w-14 items-center justify-center rounded-[18px] bg-purple text-white"><Heart size={24} /></span>
                  <h3 className="m-0 mb-4 text-[28px] font-black text-ink">{vision.title}</h3>
                  <Prose html={vision.html} className="text-[17px] [&_em]:text-ink" />
                  <BubbleTail className="text-white" />
                </div>
              )}
              {mission && (
                <div className="relative rounded-[32px] bg-ink p-9 text-lilac-200 md:p-11">
                  <span className="mb-6 flex h-14 w-14 items-center justify-center rounded-[18px] bg-pink-pale text-ink"><Chat size={24} /></span>
                  <h3 className="m-0 mb-4 text-[28px] font-black text-white">{mission.title}</h3>
                  <Prose html={mission.html} className="text-[17px] [&_em]:text-white" />
                  <BubbleTail className="text-ink" />
                </div>
              )}
            </div>
          </Container>
        </section>
      )}

      {/* Our approach: the first paragraph large, the rest as cards */}
      {approach && (
        <section className="px-6 py-24">
          <Container className="grid items-start gap-12 lg:grid-cols-2 lg:gap-20">
            <div>
              <Eyebrow>How we work</Eyebrow>
              <H2 className="mb-6">{approach.title}</H2>
              {approachLead && <Prose html={approachLead} className="text-xl leading-[1.55] text-ink" />}
            </div>
            <div className="flex flex-col gap-5">
              {approachPoints.map((para, i) => (
                <div key={i} className={`flex items-start gap-5 rounded-[28px] p-7 ${i % 2 ? "bg-lilac" : "bg-blush"}`}>
                  <span className={`flex h-12 w-12 flex-none items-center justify-center rounded-full bg-white ${i % 2 ? "text-purple" : "text-pink"}`}>{i % 2 ? <Award size={22} /> : <Heart size={22} />}</span>
                  <Prose html={para} className="pt-1 text-[17px]" />
                </div>
              ))}
            </div>
          </Container>
        </section>
      )}

      {/* Goals (from src/lib/site.ts) */}
      <section className="bg-lilac px-6 py-24">
        <Container>
          <div className="mb-12 max-w-[720px]">
            <Eyebrow>What we do</Eyebrow>
            <H2 className="mb-4">Our goals</H2>
            <p className="m-0 text-lg leading-[1.55]">We work alongside salon professionals and community partners to build awareness, share knowledge and encourage confident and compassionate responses to domestic abuse.</p>
          </div>
          <div className="grid gap-5 [grid-template-columns:repeat(auto-fit,minmax(min(250px,100%),1fr))]">
            {goals.map((g, i) => (
              <div key={g.title} className="rounded-[28px] bg-white p-8">
                <p className="m-0 mb-3 text-sm font-black tracking-[.08em] text-pink">0{i + 1}</p>
                <h3 className="m-0 mb-3 text-[21px] font-black leading-tight text-ink">{g.title}</h3>
                <p className="m-0 text-base leading-relaxed">{g.text}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* The team */}
      <section className="px-6 py-24">
        <Container>
          <div className="mb-12 text-center">
            <Eyebrow>Who we are</Eyebrow>
            <H2>Meet the team</H2>
          </div>
          <TeamGrid team={team} />
        </Container>
      </section>

      {/* Looking ahead: future plans and beyond the salon */}
      {(future || beyond) && (
        <section className="px-6">
          <Container className="rounded-[48px] bg-lilac px-[clamp(24px,5vw,64px)] py-[clamp(48px,6vw,80px)]">
            <div className="mb-10 max-w-[720px]">
              <Eyebrow>Looking ahead</Eyebrow>
              <H2>Where we’re heading</H2>
            </div>
            <div className="grid gap-5 lg:grid-cols-2">
              {[future, beyond].map((part, i) =>
                part ? (
                  <div key={part.title} className="rounded-[32px] bg-white p-8 md:p-10">
                    <span className={`mb-6 flex h-14 w-14 items-center justify-center rounded-[18px] text-white ${i ? "bg-pink" : "bg-purple"}`}>{i ? <Users size={24} /> : <Gift size={24} />}</span>
                    <h3 className="m-0 mb-4 text-[26px] font-black text-ink">{part.title}</h3>
                    <Prose html={part.html} className="text-[17px] [&_em]:text-ink" />
                  </div>
                ) : null,
              )}
            </div>
          </Container>
        </section>
      )}

      {/* Any other heading added to about.md */}
      {others.length > 0 && (
        <section className="px-6 pt-24">
          <Container className="prose max-w-[780px]">
            {others.map((o) => (
              <div key={o.title}>
                <h3>{o.title}</h3>
                <div dangerouslySetInnerHTML={{ __html: o.html }} />
              </div>
            ))}
          </Container>
        </section>
      )}

      <div className="h-24" />
      <StatsSection />

      {/* Join us: the closing line */}
      {join && (
        <section className="px-6 py-24 text-center">
          <Container className="max-w-[820px]">
            <HeartPill className="bg-blush!">{join.title}</HeartPill>
            <Prose html={join.html} className="mb-9 text-[clamp(24px,2.6vw,32px)] font-black leading-[1.3] tracking-[-0.01em] text-ink" />
            <div className="flex flex-wrap justify-center gap-3">
              <Button href={site.trainingUrl}>Start free training</Button>
              <Button href="/wall-of-solidarity/" variant="lilac">Join the Wall of Solidarity</Button>
            </div>
          </Container>
        </section>
      )}
    </>
  );
}
