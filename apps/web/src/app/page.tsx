import Image from "next/image";
import { Button, Eyebrow } from "@/components/Button";
import { ArrowRight, Award, Chat, Check, Clock, Eye, Heart, Play } from "@/components/Icons";
import { PathwayTabs } from "@/components/PathwayTabs";
import { Blob, Container, DonateBand, FaqSection, NewsSection, StatsSection, WallSection } from "@/components/Sections";
import { VideoButton } from "@/components/VideoButton";
import { getPosts } from "@/lib/content";
import { site, stats } from "@/lib/site";

export default function Home() {
  const posts = getPosts().slice(0, 3);
  // The rotating bubble shows the salon-staff figure first.
  const bubble = [stats[3], stats[0], stats[2], stats[1]];

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-lilac lg:min-h-[646px]">
        <Blob className="-right-[180px] -top-[220px] h-[640px] w-[640px] bg-[#d9c8ee] opacity-90" />
        <Blob className="-bottom-[220px] -left-40 h-[520px] w-[520px] bg-[#f1c4e0] opacity-85" />
        <Container className="relative flex flex-wrap items-center gap-14 px-6 pb-10 pt-16 lg:pb-32">
          <div className="min-w-0 flex-[1_1_600px]">
            <p className="m-0 mb-5 inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-2 text-sm font-extrabold uppercase tracking-[.04em] text-pink">
              <Heart /> A Cheshire &amp; Merseyside charity
            </p>
            <h1 className="m-0 mb-6 text-[clamp(38px,4.4vw,58px)] font-black leading-[1.06] tracking-[-0.025em] text-ink">
              Your chair could be<br />someone&apos;s <span className="text-purple">lifeline.</span>
            </h1>
            <p className="m-0 mb-4 max-w-[580px] text-[19px] font-bold leading-[1.55]">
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

          <div className="relative min-w-0 flex-[1_1_420px] self-start px-5 pb-[30px] pt-2 lg:-mt-8">
            <Blob className="bottom-[4%] right-0 h-[140px] w-[140px] bg-[#e7a9d0] opacity-70 blur-[40px]" />
            <Blob className="left-0 top-[10%] h-[120px] w-[120px] bg-[#b9a3d6] opacity-60 blur-[40px]" />
            <Image src="/images/salon-hero.png" alt="A stylist drying a client's hair in front of a salon mirror" width={1000} height={804} priority sizes="(max-width: 900px) 90vw, 582px" className="relative block aspect-[582/408] h-auto w-full max-w-[582px] object-cover lg:w-[582px] lg:max-w-none [mask-image:linear-gradient(to_bottom,#000_78%,transparent_100%)]" />

            {/* Rotating stat bubble */}
            <div className="pop absolute -right-2 top-0 [animation-delay:.5s]">
              <div className="float w-[238px] rounded-[24px_24px_24px_6px] bg-purple px-5 py-[18px] text-white shadow-[0_18px_44px_rgba(69,51,87,.26)]">
                <div className="relative h-[92px]">
                  {bubble.map((s, i) => (
                    <div key={s.value} className={`stat-layer s${i + 1}`} style={{ animationDelay: `${[0, -12, -8, -4][i]}s` }}>
                      <p className="m-0 text-[34px] font-black leading-none tracking-[-0.02em]">{s.value}</p>
                      <p className="m-0 mt-2 text-sm leading-snug text-lilac">{s.label}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Training chip */}
            <div className="pop absolute -left-2 bottom-[72px] [animation-delay:1.1s] sm:-left-6">
              <div className="float flex items-center gap-3.5 rounded-[22px] bg-white py-3.5 pl-3.5 pr-5 shadow-[0_18px_44px_rgba(69,51,87,.16)] [animation-delay:-3s]">
                <div className="flex h-12 w-12 items-center justify-center rounded-[14px] bg-blush text-pink"><Award /></div>
                <div>
                  <p className="m-0 text-base font-black text-ink">Training Hub is live</p>
                  <p className="m-0 mt-0.5 text-sm text-muted">Free · 20 mins · Certificate</p>
                </div>
              </div>
            </div>
          </div>
        </Container>

        {/* Video card pinned to the banner corner */}
        <div className="pop relative z-[2] mx-6 mb-8 [animation-delay:1.6s] lg:absolute lg:bottom-7 lg:right-[max(24px,calc((100%-1200px)/2+24px))] lg:m-0">
          <VideoButton ariaLabel="Watch how the training works, 52 second video" className="group flex w-full max-w-[356px] cursor-pointer items-center gap-4 rounded-3xl border-0 bg-white py-2.5 pl-2.5 pr-6 text-left font-[inherit] shadow-[0_24px_60px_rgba(69,51,87,.20),0_2px_6px_rgba(69,51,87,.06)]">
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
        <Container className="relative grid items-center gap-16 [grid-template-columns:repeat(auto-fit,minmax(min(340px,100%),1fr))]">
          <div>
            <div className="mb-7 flex items-center gap-3.5">
              <span className="flex flex-col border-l-[3px] border-lilac-300 pl-3.5 text-[28px] font-black leading-[.95] tracking-[-0.01em] text-pink"><span>training</span><span>hub</span></span>
              <span className="inline-flex items-center gap-2 rounded-full bg-white py-1.5 pl-2.5 pr-3 text-xs font-black uppercase tracking-[.08em] text-ink"><span className="live-dot h-2 w-2 flex-none rounded-full bg-[#2e9d6b]" aria-hidden="true" />Now live</span>
            </div>
            <h2 className="m-0 mb-5 text-[clamp(34px,4vw,52px)] font-black leading-[1.05] tracking-[-0.02em] text-ink">Learn between clients, at your own pace</h2>
            <p className="m-0 mb-8 text-lg leading-[1.65]">Built around real salon conversations and survivor stories. Your progress saves as you go, so you can stop and pick up on any device.</p>
            <ol className="m-0 mb-9 grid list-none gap-3.5 p-0">
              {["Create a free account in a minute", "Work through the 20-minute module", "Download your certificate"].map((s, i) => (
                <li key={s} className="flex items-center gap-4 rounded-[20px] bg-white px-[18px] py-4">
                  <span className={`flex h-10 w-10 flex-none items-center justify-center rounded-xl font-black ${i === 2 ? "bg-blush text-pink" : "bg-lilac text-purple"}`}>{i + 1}</span>
                  <span className="text-[17px] font-bold text-ink">{s}</span>
                </li>
              ))}
            </ol>
            <div className="flex flex-wrap gap-3">
              <Button href={site.trainingUrl}>Start free training</Button>
              <Button href="/get-support/salon-professionals/" variant="white">I&apos;m a salon owner</Button>
            </div>
          </div>
          <div className="relative pb-8">
            <div className="mx-auto box-border w-full max-w-[500px] rounded-[28px] bg-white p-8 shadow-[0_30px_70px_rgba(40,25,60,.35)]">
              <div className="mb-5 flex items-center justify-between">
                <span className="rounded-full bg-lilac px-3 py-1.5 text-[13px] font-extrabold text-purple-dark">Module 1</span>
                <span className="inline-flex items-center gap-1.5 text-sm font-bold text-muted"><Clock />20 minutes</span>
              </div>
              <h3 className="m-0 mb-2 text-2xl font-black leading-tight text-ink">Recognising domestic abuse and responding with compassion</h3>
              <p className="m-0 mb-6 text-[15px] text-muted">Turning everyday salon conversations into lifelines</p>
              <div className="mb-2 flex justify-between text-sm font-extrabold"><span className="text-ink">Your progress</span><span className="text-pink">60%</span></div>
              <div className="mb-6 h-2.5 rounded-full bg-lilac"><div className="h-full w-3/5 rounded-full bg-pink-bright" /></div>
              <ul className="m-0 mb-6 flex list-none flex-col gap-2.5 p-0">
                {["The different forms", "Let's clear a few things up"].map((s) => (
                  <li key={s} className="flex items-center gap-3 text-[15px] font-bold"><span className="flex h-[26px] w-[26px] flex-none items-center justify-center rounded-full bg-purple text-white"><Check /></span>{s}</li>
                ))}
                <li className="-mx-3 flex items-center gap-3 rounded-[14px] bg-blush px-3 py-2.5 text-[15px] font-extrabold text-ink"><span className="h-[26px] w-[26px] flex-none rounded-full border-[2.5px] border-pink-bright" />What might you notice?</li>
                <li className="flex items-center gap-3 text-[15px] font-bold text-muted"><span className="h-[26px] w-[26px] flex-none rounded-full border-2 border-lilac-200" />Responding with compassion</li>
              </ul>
              <div className="flex items-center gap-3.5 rounded-[18px] bg-lilac px-4 py-3.5">
                <Award size={30} strokeWidth={2} className="text-purple" />
                <p className="m-0 text-sm leading-snug"><strong className="text-ink">Certificate on completion</strong><br />For you and your salon to display</p>
              </div>
            </div>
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
              <h2 className="m-0 text-[clamp(34px,4vw,52px)] font-black leading-[1.05] tracking-[-0.02em] text-ink">Three small things that make a big difference</h2>
            </div>
            <p className="m-0 text-lg leading-[1.65]">We&apos;re not asking salon professionals to become counsellors. We help the people clients already confide in know what to look for, what to say, and where to point them.</p>
          </div>
          <div className="grid gap-6 [grid-template-columns:repeat(auto-fit,minmax(min(280px,100%),1fr))]">
            {[
              { n: "01", t: "Recognise", d: "Abuse isn't always physical. Learn the quieter signs, from coercive control to economic and tech abuse.", icon: <Eye />, card: "bg-lilac", tile: "bg-purple text-white", num: "text-purple" },
              { n: "02", t: "Listen", d: "Leave the door open. Respond with empathy, without judgement, and without pushing for more.", icon: <Chat />, card: "bg-blush", tile: "bg-pink text-white", num: "text-pink" },
              { n: "03", t: "Signpost", d: "Know where to point someone for specialist help, nationally and locally, when it's safe to do so.", icon: <ArrowRight size={30} strokeWidth={2} />, card: "bg-ink text-white", tile: "bg-pink-pale text-ink", num: "text-pink-pale" },
            ].map((c) => (
              <div key={c.n} className={`rounded-[32px_32px_32px_8px] px-9 pb-9 pt-10 ${c.card}`}>
                <div className={`mb-7 flex h-16 w-16 items-center justify-center rounded-[20px] ${c.tile}`}>{c.icon}</div>
                <p className={`m-0 mb-1.5 text-sm font-black tracking-[.08em] ${c.num}`}>{c.n}</p>
                <h3 className={`m-0 mb-3 text-[28px] font-black ${c.n === "03" ? "" : "text-ink"}`}>{c.t}</h3>
                <p className={`m-0 text-[17px] leading-relaxed ${c.n === "03" ? "text-lilac-200" : ""}`}>{c.d}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <StatsSection />
      <WallSection />
      <FaqSection />
      <NewsSection posts={posts} />
      <DonateBand />
    </>
  );
}
