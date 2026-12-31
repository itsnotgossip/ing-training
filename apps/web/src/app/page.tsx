import Image from "next/image";
import { Button, Eyebrow } from "@/components/Button";
import { BubbleTail } from "@/components/BubbleTail";
import { ArrowRight, Heart, Play } from "@/components/Icons";
import { ModulePreview } from "@/components/ModulePreview";
import { PathwayTabs } from "@/components/PathwayTabs";
import { Blob, Container, FaqSection, NewsSection, StatsSection } from "@/components/Sections";
import { WallSection } from "@/components/Wall";
import { VideoButton } from "@/components/VideoButton";
import { getPosts, getWall } from "@/lib/content";
import { site, stats } from "@/lib/site";
import { seo } from "@/lib/meta";

export const metadata = seo("/", undefined, site.description);

export default function Home() {
  const posts = getPosts().slice(0, 3);
  // The rotating bubble shows the salon-staff figure first.
  const bubble = [stats[3], stats[0], stats[2], stats[1]];

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-lilac px-6 lg:min-h-[646px]">
        <Blob className="-right-[180px] -top-[220px] h-[640px] w-[640px] bg-[#d9c8ee] opacity-90" />
        <Blob className="-bottom-[220px] -left-40 h-[520px] w-[520px] bg-[#f1c4e0] opacity-85" />
        <Container className="relative flex flex-wrap items-center gap-14 pb-10 pt-16 lg:pb-24">
          <div className="min-w-0 flex-[1_1_600px]">
            <p className="m-0 mb-5 inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-2 text-sm font-extrabold uppercase tracking-[.04em] text-pink">
              <Heart /> A Cheshire &amp; Merseyside charity
            </p>
            <h1 className="m-0 mb-6 text-[clamp(38px,4.4vw,58px)] font-black leading-[1.06] tracking-[-0.025em] text-ink">
              Your chair could be<br />someone&apos;s <span className="text-pink">lifeline.</span>
            </h1>
            <p className="m-0 mb-4 max-w-[580px] text-[19px] font-bold leading-[1.5]">
              We&apos;re a Cheshire &amp; Merseyside charity helping hair and beauty professionals recognise the signs of domestic abuse and respond with compassion.
            </p>
            <p className="m-0 mb-8 max-w-[580px] text-[17px] leading-relaxed">
              Clients share things in the chair they don&apos;t tell anyone else, so you&apos;re often the first to notice when something isn&apos;t right. Our <strong className="text-ink">free online training</strong> takes around 20 minutes. It gives you the confidence to listen, support and signpost safely, with a certificate for you and your salon at the end.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button href={site.trainingUrl}>Start free training <ArrowRight /></Button>
              <Button href="/get-support/" variant="white">I need support</Button>
            </div>
          </div>

          <div className="relative min-w-0 flex-[1_1_420px] self-start pb-16 pt-2 lg:-mt-8 lg:pb-24">
            {/* Two overlapping salon photos, a heart and the stat bubble */}
            <div className="relative ml-auto w-[84%] lg:mr-[calc(-1*min(120px,max(0px,(100vw-1200px)/2)))] lg:w-[calc(84%+min(120px,max(0px,(100vw-1200px)/2)))]">
              <div className="overflow-hidden rounded-[36px] border-[6px] border-solid border-white shadow-[0_24px_60px_rgba(69,51,87,.18)]">
                <Image src="/images/content/banner-get-support.jpg" alt="An empty salon chair in front of a round mirror, in soft morning light" width={1536} height={1024} priority sizes="(max-width: 900px) 80vw, 640px" className="block aspect-square h-auto w-full object-cover sm:aspect-[6/5] lg:aspect-square" />
              </div>
              {/* A simple tilted heart on the right-hand edge of the photo, halfway down */}
              <div aria-hidden="true" className="pop absolute right-0 top-1/2 translate-x-1/2 -translate-y-1/2 [animation-delay:.9s]">
                <div className="float [animation-delay:-2s]">
                  <Heart size={68} className="rotate-[14deg] fill-pink-bright text-pink-bright drop-shadow-[0_12px_20px_rgba(169,77,136,.35)]" />
                </div>
              </div>
            </div>
            <div className="absolute -bottom-4 left-[2%] w-[52%] overflow-hidden lg:bottom-4 lg:left-2 lg:w-[57%] rounded-[30px] border-[6px] border-solid border-white shadow-[0_24px_50px_rgba(69,51,87,.22)]">
              <Image src="/images/content/banner-salon-professionals.jpg" alt="A stylist combing a client's long hair in the salon" width={1536} height={1024} sizes="(max-width: 900px) 40vw, 320px" className="block aspect-square h-auto w-full object-cover object-[60%_50%]" />
            </div>

            {/* Rotating stat bubble */}
            <div className="pop absolute -left-3 top-[4%] origin-top-left scale-[.82] [animation-delay:.5s] sm:scale-100 lg:top-[6%] min-[1140px]:-left-6">
              <div className="float relative w-[238px] rounded-[24px] bg-purple px-5 py-[18px] text-white shadow-[0_18px_44px_rgba(69,51,87,.26)]">
                <div className="relative h-[92px]">
                  {bubble.map((s, i) => (
                    <div key={s.value} className={`stat-layer s${i + 1}`} style={{ animationDelay: `${[0, -12, -8, -4][i]}s` }}>
                      <p className="m-0 text-[34px] font-black leading-none tracking-[-0.02em]">{s.value}</p>
                      <p className="m-0 mt-2 text-sm leading-snug text-lilac">{s.label}</p>
                    </div>
                  ))}
                </div>
                <BubbleTail className="text-purple" />
              </div>
            </div>

          </div>
        </Container>

        {/* Video card pinned to the banner corner */}
        <div className="pop relative z-[2] mb-8 [animation-delay:1.6s] lg:absolute lg:bottom-7 lg:right-7 lg:m-0">
          <VideoButton ariaLabel="Watch how the training works, 52 second video" className="group flex w-full max-w-[356px] cursor-pointer items-center gap-4 rounded-3xl border-2 border-solid border-transparent bg-white transition-[border-color,translate,box-shadow] duration-300 ease-out hover:-translate-y-1 hover:border-purple hover:shadow-[0_30px_70px_rgba(69,51,87,.26),0_2px_6px_rgba(69,51,87,.06)] py-2.5 pl-2.5 pr-6 text-left font-[inherit] shadow-[0_24px_60px_rgba(69,51,87,.20),0_2px_6px_rgba(69,51,87,.06)]">
            <span className="relative block h-[95px] w-[168px] flex-none overflow-hidden rounded-2xl bg-lilac-200">
              <Image src="/images/training-video-poster.jpg" alt="" width={336} height={190} className="block h-full w-full object-cover" />
              <span className="absolute inset-0 bg-[rgba(69,51,87,.18)]" />
              <span className="pulse absolute left-1/2 top-1/2 -ml-[22px] -mt-[22px] flex h-11 w-11 items-center justify-center rounded-full bg-white text-pink shadow-[0_6px_16px_rgba(46,33,64,.3)]"><Play className="ml-0.5" /></span>
              <span className="absolute bottom-1.5 right-2 rounded-md bg-[rgba(46,33,64,.75)] px-[7px] py-0.5 text-[11px] font-extrabold text-white">0:52</span>
            </span>
            <span className="flex min-w-0 flex-col gap-0.5">
              <span className="text-xs font-black uppercase leading-tight tracking-[.08em] text-pink">Watch the video</span>
              <span className="text-lg font-black leading-[1.15] text-ink transition-colors group-hover:text-purple">See how the training works</span>
            </span>
          </VideoButton>
        </div>
      </section>

      {/* Where to start */}
      <section className="px-6 pb-[120px] pt-24">
        <Container>
          <div className="mx-auto mb-9 max-w-[640px] text-center">
            <Eyebrow>Where to start</Eyebrow>
            <h2 className="m-0 text-[clamp(32px,3.4vw,44px)] font-black leading-[1.1] tracking-[-0.01em] text-ink">What best describes you?</h2>
          </div>
          <PathwayTabs />
        </Container>
      </section>

      {/* Training */}
      <section className="relative overflow-hidden bg-lilac px-6 py-[120px]">
        <Blob className="-left-[180px] -top-[180px] h-[560px] w-[560px] bg-[#e9bfdc] opacity-70" />
        <Blob className="-bottom-[200px] -right-40 h-[560px] w-[560px] bg-[#cdb8ea] opacity-80" />
        <Container className="relative grid items-start gap-x-16 gap-y-10 [grid-template-columns:repeat(auto-fit,minmax(min(340px,100%),1fr))]">
          <div>
            {/* Same height as the "Now live" row on the right, so the module
                card lines up with the top of this heading. */}
            <div className="mb-7 flex h-14 items-center">
              <span className="flex flex-col border-l-[3px] border-lilac-300 pl-3.5 text-[28px] font-black leading-[.95] tracking-[-0.01em] text-pink"><span>training</span><span>hub</span></span>
            </div>
            <h2 className="m-0 mb-5 text-[clamp(32px,3.4vw,44px)] font-black leading-[1.1] tracking-[-0.01em] text-ink">Learn between clients, at your own pace</h2>
            <p className="m-0 mb-8 text-lg leading-[1.55]">Built around real salon conversations and survivor stories. Your progress saves as you go, so you can stop and pick up on any device.</p>
            <ol className="m-0 mb-9 flex list-none flex-col gap-4 p-0">
              {["Create a free account in a minute", "Work through the 20-minute module", "Download your certificate"].map((s, i) => (
                <li key={s} className="relative flex items-center gap-4">
                  {i < 2 && <span aria-hidden="true" className="absolute left-[15px] top-8 h-4 w-0.5 bg-lilac-300" />}
                  <span className={`flex h-8 w-8 flex-none items-center justify-center rounded-full text-[15px] font-black text-white ${i === 2 ? "bg-pink" : "bg-purple"}`}>{i + 1}</span>
                  <span className="text-[17px] font-bold text-ink">{s}</span>
                </li>
              ))}
            </ol>
            <div className="flex flex-wrap gap-3">
              <Button href={site.trainingUrl}>Start free training <ArrowRight /></Button>
              <Button href="/get-support/salon-professionals/" variant="white">I&apos;m a salon owner</Button>
            </div>
          </div>
          <div className="relative pb-12">
            <div className="mx-auto mb-7 flex h-14 max-w-[500px] items-center justify-end">
              <span className="inline-flex items-center gap-2 rounded-full bg-white py-1.5 pl-2.5 pr-3 text-xs font-black uppercase tracking-[.08em] text-ink"><span className="live-dot h-2 w-2 flex-none rounded-full bg-[#2e9d6b]" aria-hidden="true" />Now live</span>
            </div>
            <ModulePreview />
            <div className="absolute inset-x-0 bottom-0 flex justify-center">
              <VideoButton className="pop flex cursor-pointer items-center gap-3 whitespace-nowrap rounded-full border-0 bg-ink py-2.5 pl-2.5 pr-6 font-[inherit] text-base font-black text-white shadow-[0_18px_44px_rgba(69,51,87,.3)] [animation-delay:.6s]">
                <span className="pulse flex h-11 w-11 items-center justify-center rounded-full bg-pink-bright text-ink-deep"><Play size={18} /></span>
                Watch how it works
              </VideoButton>
            </div>
          </div>
        </Container>
      </section>

      {/* Recognise, Listen, Signpost */}
      <section className="px-6 py-[120px]">
        <Container>
          <div className="mb-14 grid items-end gap-8 [grid-template-columns:repeat(auto-fit,minmax(min(320px,100%),1fr))]">
            <div>
              <Eyebrow>Our approach</Eyebrow>
              <h2 className="m-0 text-[clamp(32px,3.4vw,44px)] font-black leading-[1.1] tracking-[-0.01em] text-ink">Three small things that make a big difference</h2>
            </div>
            <p className="m-0 text-lg leading-[1.55]">We&apos;re not asking salon professionals to become counsellors. We help the people clients already confide in know what to look for, what to say, and where to point them.</p>
          </div>
          <div className="grid gap-x-6 gap-y-14 pb-8 [grid-template-columns:repeat(auto-fit,minmax(min(280px,100%),1fr))]">
            {[
              { n: "01", t: "Recognise", d: "Abuse isn't always physical. Learn the quieter signs, from coercive control to economic and tech abuse.", card: "bg-lilac", tail: "text-lilac", tile: "bg-purple text-white" },
              { n: "02", t: "Listen", d: "Leave the door open. Respond with empathy, without judgement, and without pushing for more.", card: "bg-blush", tail: "text-blush", tile: "bg-pink text-white" },
              { n: "03", t: "Signpost", d: "Know where to point someone for specialist help, nationally and locally, when it's safe to do so.", card: "bg-ink text-white", tail: "text-ink", tile: "bg-pink-pale text-ink" },
            ].map((c) => (
              <div key={c.n} className={`relative rounded-[32px] px-9 pb-9 pt-10 ${c.card}`}>
                <div className={`mb-6 flex h-16 w-16 items-center justify-center rounded-[20px] text-[26px] font-black tracking-[-0.02em] ${c.tile}`}>{c.n}</div>
                <h3 className={`m-0 mb-3 text-[28px] font-black ${c.n === "03" ? "" : "text-ink"}`}>{c.t}</h3>
                <p className={`m-0 text-[17px] leading-relaxed ${c.n === "03" ? "text-lilac-200" : ""}`}>{c.d}</p>
                <BubbleTail className={c.tail} />
              </div>
            ))}
          </div>
        </Container>
      </section>

      <StatsSection />
      <WallSection wall={getWall()} />
      <FaqSection />
      <NewsSection posts={posts} />
    </>
  );
}
