import Image from "next/image";
import Link from "next/link";
import { Button, HeartPill } from "@/components/Button";
import { BubbleTail } from "@/components/BubbleTail";
import { ArrowRight, Award, Check, Clock, Heart, Play, Scissors } from "@/components/Icons";
import { ModulePreview } from "@/components/ModulePreview";
import { Blob, Container, FaqSection } from "@/components/Sections";
import { VideoButton } from "@/components/VideoButton";
import { site } from "@/lib/site";
import { openGraph } from "@/lib/meta";

// The Training Hub's front page. The training itself, with sign-up and log-in,
// is the separate website at training.itsnotgossip.org.

export const metadata = {
  title: "Free domestic abuse awareness training for salons",
  description:
    "Free online training for hair and beauty professionals: learn to recognise the signs of domestic abuse and respond with compassion. Around 20 minutes, with a certificate.",
  alternates: { canonical: "/training/" },
  openGraph: openGraph({ url: "/training/", title: "Free domestic abuse awareness training for salons" }),
};

const FACTS = [
  { icon: <Heart size={18} />, label: "Free" },
  { icon: <Clock size={18} />, label: "Around 20 minutes" },
  { icon: <Award size={18} strokeWidth={2.4} />, label: "Certificate" },
];

const WHY = [
  {
    icon: <Scissors />,
    title: "Made for salons",
    text: "Built around real salon conversations, disclosures and survivor stories.",
    card: "bg-lilac",
    tail: "text-lilac",
    tile: "bg-purple text-white",
  },
  {
    icon: <Award />,
    title: "Certificate included",
    text: "Finish the module and download a certificate for you, and one for your salon to display.",
    card: "bg-blush",
    tail: "text-blush",
    tile: "bg-pink text-white",
  },
  {
    icon: <Heart size={24} />,
    title: "By It's Not Gossip",
    text: "Created by the charity turning everyday salon conversations into lifelines.",
    card: "bg-ink text-white",
    tail: "text-ink",
    tile: "bg-pink-pale text-ink",
  },
];

const LEARN = [
  "What domestic abuse is, and the forms it takes",
  "The signs you might notice in a client",
  "How survivors really disclose, and how to leave the door open",
  "What to do (and what not to do) when someone opens up",
  "Where to signpost someone for help, nationally and locally",
  "How to look after your own wellbeing",
];

const STEPS = [
  { title: "Create a free account", text: "It takes about a minute. All you need is your name and email address." },
  { title: "Work through the module", text: "Short steps you can fit between clients. Your progress saves, so pick up on any device." },
  { title: "Download your certificate", text: "One for you, and one for your salon to display." },
];

const h2 = "m-0 text-[clamp(32px,3.4vw,44px)] font-black leading-[1.1] tracking-[-0.01em] text-ink";

export default function Training() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-lilac px-6">
        <Blob className="-right-[180px] -top-[220px] h-[640px] w-[640px] bg-[#d9c8ee] opacity-90" />
        <Blob className="-bottom-[220px] -left-40 h-[520px] w-[520px] bg-[#f1c4e0] opacity-85" />
        <Container className="relative grid items-center gap-x-16 gap-y-12 pb-20 pt-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,460px)] lg:pb-24">
          <div>
            <HeartPill>Training Hub</HeartPill>
            <h1 className="m-0 mb-6 text-[clamp(36px,4.2vw,56px)] font-black leading-[1.06] tracking-[-0.025em] text-ink [text-wrap:balance]">
              Free domestic abuse awareness training for <span className="text-pink">salons</span>
            </h1>
            <p className="m-0 mb-4 max-w-[580px] text-[19px] font-bold leading-[1.5]">
              Your clients talk to you like no one else. Learn to recognise the signs of domestic abuse and respond with compassion.
            </p>
            <p className="m-0 mb-7 max-w-[580px] text-[17px] leading-relaxed">
              Work through the training online at your own pace, in short sessions that fit around the salon. Finish and download a certificate for you and your salon to display.
            </p>
            <ul className="m-0 mb-8 flex list-none flex-wrap gap-2.5 p-0">
              {FACTS.map((f) => (
                <li key={f.label} className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-[15px] font-extrabold text-ink">
                  <span className="text-pink">{f.icon}</span>
                  {f.label}
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
              <Button href={site.trainingUrl}>Start free training <ArrowRight /></Button>
              <p className="m-0 text-base">
                Already signed up?{" "}
                <a href={site.trainingLoginUrl} className="font-extrabold text-purple">Log in</a>
              </p>
            </div>
          </div>
          <ModulePreview />
        </Container>
      </section>

      {/* Why this training */}
      <section className="px-6 py-[120px]">
        <Container>
          <div className="grid gap-x-6 gap-y-14 pb-8 [grid-template-columns:repeat(auto-fit,minmax(min(280px,100%),1fr))]">
            {WHY.map((c) => (
              <div key={c.title} className={`relative rounded-[32px] px-9 pb-9 pt-10 ${c.card}`}>
                <div className={`mb-6 flex h-16 w-16 items-center justify-center rounded-[20px] ${c.tile}`}>{c.icon}</div>
                <h2 className={`m-0 mb-3 text-[28px] font-black ${c.card.includes("text-white") ? "" : "text-ink"}`}>{c.title}</h2>
                <p className={`m-0 text-[17px] leading-relaxed ${c.card.includes("text-white") ? "text-lilac-200" : ""}`}>{c.text}</p>
                <BubbleTail className={c.tail} />
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* What you'll learn */}
      <section className="px-6 pb-[120px]">
        <Container className="grid items-center gap-x-16 gap-y-12 [grid-template-columns:repeat(auto-fit,minmax(min(380px,100%),1fr))]">
          <div>
            <h2 className={`${h2} mb-5`}>What you&apos;ll learn</h2>
            <p className="m-0 mb-8 text-lg leading-[1.55]">
              Clients share things in the chair they don&apos;t tell anyone else, so you&apos;re often well placed to notice when something isn&apos;t right. The training gives you the confidence to listen, support and signpost safely. It&apos;s not about stepping in or becoming a counsellor.
            </p>
            <ul className="m-0 flex list-none flex-col gap-3.5 p-0">
              {LEARN.map((item) => (
                <li key={item} className="flex items-start gap-3.5 text-[17px] font-bold leading-snug text-ink">
                  <span className="mt-px flex h-[26px] w-[26px] flex-none items-center justify-center rounded-full bg-purple text-white"><Check /></span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <VideoButton ariaLabel="Watch how the training works, 52 second video" className="group relative block w-full cursor-pointer overflow-hidden rounded-[32px] border-0 bg-lilac-200 p-0 text-left font-[inherit] shadow-[0_30px_70px_rgba(69,51,87,.22)]">
            <Image src="/images/training-video-poster.jpg" alt="" width={1280} height={720} sizes="(max-width: 900px) 90vw, 544px" className="block aspect-video h-auto w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
            <span className="absolute inset-0 bg-[rgba(69,51,87,.22)]" />
            <span className="pulse absolute left-1/2 top-1/2 -ml-9 -mt-9 flex h-[72px] w-[72px] items-center justify-center rounded-full bg-white text-pink shadow-[0_10px_24px_rgba(46,33,64,.3)]"><Play size={26} className="ml-1" /></span>
            <span className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-3">
              <span className="rounded-full bg-white px-4 py-2 text-[15px] font-black text-ink">See how the training works</span>
              <span className="rounded-md bg-[rgba(46,33,64,.75)] px-2 py-1 text-[13px] font-extrabold text-white">0:52</span>
            </span>
          </VideoButton>
        </Container>
      </section>

      {/* How it works */}
      <section className="relative overflow-hidden bg-ink px-6 py-[110px] text-white">
        <Blob className="-left-[180px] -top-[200px] h-[520px] w-[520px] bg-purple opacity-50" />
        <Blob className="-bottom-[220px] -right-40 h-[520px] w-[520px] bg-pink opacity-40" />
        <Container className="relative">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
            <h2 className={`${h2} !text-white`}>How it works</h2>
            <Button href={site.trainingUrl}>Start free training <ArrowRight /></Button>
          </div>
          <ol className="m-0 grid list-none gap-5 p-0 [grid-template-columns:repeat(auto-fit,minmax(min(260px,100%),1fr))]">
            {STEPS.map((s, i) => (
              <li key={s.title} className="rounded-[28px] bg-white/10 p-8">
                <span className={`mb-5 flex h-12 w-12 items-center justify-center rounded-full text-xl font-black ${i === STEPS.length - 1 ? "bg-pink text-white" : "bg-pink-pale text-ink"}`}>{i + 1}</span>
                <h3 className="m-0 mb-2 text-[22px] font-black">{s.title}</h3>
                <p className="m-0 text-[16px] leading-relaxed text-lilac-200">{s.text}</p>
              </li>
            ))}
          </ol>
          <p className="m-0 mt-10 text-[17px] text-lilac-200">
            Want face-to-face training for your whole salon team?{" "}
            <Link href="/contact/" className="font-extrabold text-pink-pale">Get in touch</Link>
          </p>
        </Container>
      </section>

      <FaqSection />
    </>
  );
}
