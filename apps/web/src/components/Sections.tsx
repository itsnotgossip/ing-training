import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { faqs, site, stats, wallSalons } from "@/lib/site";
import { formatDate, toInlineHtml, type Post } from "@/lib/content";
import { Button, Eyebrow } from "./Button";
import { CountUp } from "./CountUp";
import { ArrowRight, Award, Heart, Plus, Scissors } from "./Icons";

export const Container = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
  <div className={`mx-auto max-w-[1152px] ${className}`}>{children}</div>
);

const H2 = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
  <h2 className={`m-0 text-[clamp(32px,3.4vw,44px)] font-black leading-[1.1] tracking-[-0.01em] text-ink ${className}`}>{children}</h2>
);

// Soft blurred colour blobs used behind lilac sections.
export const Blob = ({ className }: { className: string }) => <div aria-hidden="true" className={`pointer-events-none absolute rounded-full blur-[80px] ${className}`} />;

export function StatsSection() {
  return (
    <section className="bg-white px-6">
      <Container>
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-[720px]">
            <Eyebrow>Why it matters</Eyebrow>
            <H2 className="[text-wrap:balance]">Domestic abuse is more common than most people think</H2>
          </div>
          <p className="m-0 max-w-[380px] text-[17px] leading-relaxed">Salon professionals are well placed to notice when something isn&apos;t right. A kind, safe response can make all the difference.</p>
        </div>
        <div className="grid gap-5 [grid-template-columns:repeat(auto-fit,minmax(240px,1fr))]">
          {stats.map((s, i) => {
            const last = i === stats.length - 1;
            return (
              <div key={s.value} className={`rounded-[28px] p-8 ${last ? "bg-pink text-white" : "bg-lilac"}`}>
                <p className={`m-0 mb-2.5 text-[52px] font-black leading-none tracking-[-0.02em] ${last ? "" : "text-purple"}`}><CountUp value={s.value} /></p>
                <p className="m-0 text-base leading-normal">{s.label}</p>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

export function FaqSection() {
  return (
    <section className="px-6 py-[120px]">
      <Container className="flex flex-wrap items-start gap-14">
        <div className="max-w-[540px] flex-[1_1_440px]">
          <h2 className="m-0 mb-[18px] text-[clamp(32px,3.4vw,44px)] font-black leading-[1.1] tracking-[-0.01em] text-ink">Questions about the training</h2>
          <p className="m-0 mb-7 text-lg leading-[1.65]">Can&apos;t find what you&apos;re looking for? We&apos;d love to hear from you.</p>
          <Button href="/contact/" variant="purple">Get in touch</Button>
        </div>
        <div className="flex min-w-0 flex-[999_1_560px] flex-col gap-3">
          {faqs.map((f, i) => (
            <details key={f.q} open={i === 0} className="rounded-[20px] bg-lilac px-7">
              <summary className="flex items-center justify-between gap-4 py-6 text-[19px] font-extrabold text-ink">
                {f.q}
                <span className="faq-plus flex h-9 w-9 flex-none items-center justify-center rounded-full bg-white text-purple transition-transform"><Plus /></span>
              </summary>
              <p className="prose-intro m-0 pb-6 text-[17px] leading-[1.65]" dangerouslySetInnerHTML={{ __html: toInlineHtml(f.a) }} />
            </details>
          ))}
        </div>
      </Container>
    </section>
  );
}

const categoryLabel = (p: Post) => p.categories.includes("Events") ? "Event" : p.categories[0] ?? "News";

export function NewsSection({ posts, title = "News & events", latestLabel = true }: { posts: Post[]; title?: string; latestLabel?: boolean }) {
  const [first, ...rest] = posts;
  if (!first) return null;
  return (
    <section className="px-6 pb-[120px]">
      <Container>
        <div className="mb-9 flex flex-wrap items-end justify-between gap-6">
          <h2 className="m-0 text-[clamp(32px,3.4vw,44px)] font-black leading-[1.1] tracking-[-0.01em] text-ink">{title}</h2>
          <Link href="/blog/" className="group inline-flex items-center gap-2 text-[17px] font-extrabold text-purple no-underline">All news <ArrowRight className="transition-transform group-hover:translate-x-1" /></Link>
        </div>
        <div className="grid gap-6 [grid-template-columns:repeat(auto-fit,minmax(min(320px,100%),1fr))]">
          <Link href={`/${first.slug}/`} className="card-hover relative flex flex-col overflow-hidden rounded-[32px] bg-purple p-3 text-white no-underline hover:text-white">
            <Blob className="-right-20 -top-20 h-80 w-80 bg-[#c58cc0] opacity-70 blur-[60px]" />
            <div className="relative h-[170px] w-full flex-none overflow-hidden rounded-[22px] bg-lilac-200">
              {first.image && <Image src={first.image} alt="" fill sizes="(max-width: 760px) 90vw, 560px" className="object-cover" />}
              {latestLabel && <span className="absolute left-3.5 top-3.5 rounded-full bg-white px-3 py-1.5 text-[13px] font-extrabold text-purple-dark shadow-[0_4px_12px_rgba(46,33,64,.18)]">Latest</span>}
            </div>
            <div className="relative px-5 pb-5 pt-5">
              <p className="m-0 mb-2 text-[15px] font-extrabold text-pink-pale">{formatDate(first.date, "month")} · {categoryLabel(first)}</p>
              <h3 className="m-0 text-[26px] font-black leading-[1.2]">{first.title}</h3>
            </div>
          </Link>
          <div className="flex flex-col gap-4">
            {rest.slice(0, 2).map((p, i) => (
              <Link key={p.slug} href={`/${p.slug}/`} className={`card-hover flex flex-1 items-center gap-5 rounded-[28px] p-3 pr-7 text-body no-underline ${i === 0 ? "bg-blush" : "bg-lilac"}`}>
                {p.image && (
                  <div className="relative aspect-square h-full min-h-24 flex-none overflow-hidden rounded-[20px] bg-white">
                    <Image src={p.image} alt="" fill sizes="200px" className="object-cover" />
                  </div>
                )}
                <div className="min-w-0 flex-1 py-2">
                  <p className="m-0 mb-2 text-sm font-extrabold text-pink">{formatDate(p.date, "month")} · {categoryLabel(p)}</p>
                  <h3 className="m-0 text-[21px] font-black leading-[1.3] text-ink">{p.title}</h3>
                </div>
                <ArrowRight size={22} className={`flex-none ${i === 0 ? "text-pink" : "text-purple"}`} />
              </Link>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

export function DonateBand() {
  return (
    <section aria-label="Support our work" className="relative px-6 text-body [background:linear-gradient(to_bottom,transparent_50%,var(--color-ink)_50%)]">
      <Container className="flex flex-wrap items-center justify-between gap-8 rounded-[40px] bg-blush p-[clamp(36px,5vw,64px)]">
        <div className="max-w-[620px]">
          <H2 className="mb-3.5">You can be the difference</H2>
          <p className="m-0 text-lg leading-relaxed">Every donation helps us train more salon professionals to recognise the signs and respond with care.</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button href={site.donateUrl}>Donate</Button>
          <Button href="/get-involved/" variant="white">Get involved</Button>
        </div>
      </Container>
    </section>
  );
}

// Floating salon logos around the Wall of Solidarity panel. Until salons have
// joined, soft placeholders show instead.
const bubbles: [left: number, top: number, size: number, opacity: number, drift: 1 | 2 | 3, dur: number, delay: number, mobile: boolean, pink?: boolean][] = [
  [3, 8, 120, 1, 1, 14, 0, true], [17, 30, 84, 0.7, 2, 17, -4, false], [6, 52, 140, 0.9, 3, 16, -8, true],
  [19, 74, 96, 0.6, 1, 19, -2, false, true], [4, 82, 72, 0.5, 2, 13, -6, false], [24, 6, 70, 0.55, 3, 18, -3, false],
  [29, 86, 110, 0.85, 1, 15, -9, false], [86, 6, 104, 0.85, 2, 15, -1, true, true], [74, 22, 76, 0.6, 3, 18, -7, false],
  [88, 40, 128, 1, 1, 17, -5, true], [73, 62, 92, 0.7, 2, 14, -3, false], [87, 74, 80, 0.55, 3, 19, -10, false, true],
  [68, 4, 64, 0.5, 1, 16, -12, false], [66, 84, 120, 0.9, 3, 15, -6, false], [44, 2, 60, 0.4, 2, 20, -2, false],
  [52, 90, 66, 0.45, 1, 18, -8, false, true],
];

export function WallSection({ standalone = false }: { standalone?: boolean }) {
  return (
    <section className={standalone ? "px-6 pb-24" : "px-6 pt-[120px]"}>
      <div className="relative mx-auto flex min-h-[680px] items-center justify-center overflow-hidden rounded-[48px] bg-lilac px-6 py-24">
        <div aria-hidden="true" className="absolute inset-0">
          {bubbles.map(([left, top, size, opacity, drift, dur, delay, mobile, pink], i) => {
            const salon = wallSalons[i];
            return (
              <div key={i} className={`wall-logo drift${drift} absolute ${mobile ? "" : "max-sm:hidden"}`} style={{ left: `${left}%`, top: `${top}%`, width: size, height: size, opacity: salon ? 1 : opacity, animationDuration: `${dur}s`, animationDelay: `${delay}s` }}>
                <div className={`flex h-full w-full flex-col items-center justify-center gap-1 overflow-hidden rounded-full text-center font-extrabold leading-[1.1] text-[#9a8cb0] shadow-[0_14px_36px_rgba(69,51,87,.10)] ${pink ? "bg-blush" : "bg-white"}`} style={{ fontSize: Math.max(10, Math.round(size / 9.5)) }}>
                  {salon ? (
                    <Image src={salon.logo} alt="" width={size} height={size} className="h-[70%] w-[70%] object-contain" />
                  ) : (
                    <>
                      <Scissors size={Math.round(size / 3.9)} className="text-lilac-300" />
                      <span>Salon<br />logo</span>
                    </>
                  )}
                </div>
              </div>
            );
          })}
        </div>
        <div aria-hidden="true" className="absolute left-1/2 top-1/2 h-[520px] w-[720px] max-w-full -translate-x-1/2 -translate-y-1/2 rounded-full bg-lilac blur-[30px]" />
        <div className="relative max-w-[560px] text-center">
          <Eyebrow className="mb-3.5">Get involved</Eyebrow>
          <h2 className="m-0 mb-5 text-[clamp(38px,4.6vw,60px)] font-black leading-[1.02] tracking-[-0.02em] text-ink">Join the Wall of Solidarity</h2>
          <p className="m-0 mb-8 text-[19px] leading-[1.65]">Salons and supporters across the region standing with survivors. Add your salon and show clients your chair is a safe place to talk.</p>
          <div className="flex flex-wrap justify-center gap-3">
            <Button href={`mailto:${site.email}?subject=${encodeURIComponent("Wall of Solidarity")}`} variant="purple">Add your salon</Button>
            {!standalone && <Button href="/wall-of-solidarity/" variant="white">See the wall</Button>}
          </div>
        </div>
      </div>
    </section>
  );
}

// Banner at the top of inner pages: eyebrow, title, intro and illustration.
export function PageBanner({ eyebrow, title, introHtml, image, children }: { eyebrow?: string; title: string; introHtml?: string; image?: string; children?: ReactNode }) {
  return (
    <section className="relative overflow-hidden bg-lilac px-6">
      <Blob className="-right-[180px] -top-[220px] h-[640px] w-[640px] bg-[#d9c8ee] opacity-90" />
      <Blob className="-bottom-[220px] -left-40 h-[520px] w-[520px] bg-[#f1c4e0] opacity-85" />
      <Container className="relative flex flex-wrap items-center gap-14 py-16 md:py-20">
        <div className="min-w-0 flex-[1_1_560px]">
          {eyebrow && (
            <p className="m-0 mb-5 inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-2 text-sm font-extrabold uppercase tracking-[.04em] text-pink">
              <Heart /> {eyebrow}
            </p>
          )}
          <h1 className="m-0 mb-6 text-[clamp(36px,4.2vw,56px)] font-black leading-[1.06] tracking-[-0.025em] text-ink">{title}</h1>
          {introHtml && <div className="prose-intro max-w-[620px]" dangerouslySetInnerHTML={{ __html: introHtml }} />}
          {children}
        </div>
        {image && (
          <div className="min-w-0 flex-[1_1_360px]">
            <Image src={image} alt="" width={1000} height={760} priority className="mx-auto block h-auto w-full max-w-[480px]" sizes="(max-width: 900px) 90vw, 480px" />
          </div>
        )}
      </Container>
    </section>
  );
}

export function NeedHelpCard() {
  return (
    <div className="rounded-[28px] bg-ink p-8 text-white">
      <p className="m-0 mb-1.5 text-sm font-extrabold uppercase tracking-[.06em] text-pink-pale">Do you need help?</p>
      <p className="m-0 mb-4 text-[15px] leading-relaxed text-lilac-200">If you or someone else is in immediate danger, call <strong className="text-white">999</strong>. If you can&apos;t speak, press 55.</p>
      <p className="m-0 mb-1 text-base font-bold">{site.helpline.name} (Refuge)</p>
      <a href={`tel:${site.helpline.tel}`} className="mb-4 block text-[32px] font-black tracking-[-0.01em] text-white no-underline hover:text-pink-pale">{site.helpline.number}</a>
      <p className="m-0 text-[15px] leading-relaxed text-lilac-200">
        Free, confidential and 24/7. Or visit{" "}
        <a href="https://www.womensaid.org.uk" target="_blank" rel="noopener noreferrer" className="font-bold text-pink-pale">womensaid.org.uk</a> for information and support.
      </p>
    </div>
  );
}

// A screenshot of the training in a floating browser window, on the same
// soft pink and lilac wash as the video thumbnail.
function TrainingShot({ className = "h-[200px]", tag = true }: { className?: string; tag?: boolean }) {
  return (
    <div className={`relative overflow-hidden rounded-[20px] bg-[#f4eef8] ${className}`}>
      <Blob className="-left-10 -top-12 h-44 w-44 bg-[#eab6d6] opacity-90 blur-[40px]" />
      <Blob className="-bottom-14 -right-8 h-48 w-48 bg-[#c7b3e6] opacity-90 blur-[40px]" />
      <div className="absolute left-1/2 top-7 w-[84%] max-w-[300px] -translate-x-1/2 rotate-[-4deg] overflow-hidden rounded-xl bg-white shadow-[0_18px_40px_rgba(69,51,87,.25)]">
        <div className="flex items-center gap-1 border-b border-line px-2.5 py-1.5" aria-hidden="true">
          <span className="h-1.5 w-1.5 rounded-full bg-pink-bright" /><span className="h-1.5 w-1.5 rounded-full bg-lilac-300" /><span className="h-1.5 w-1.5 rounded-full bg-lilac-300" />
          <span className="ml-1.5 truncate text-[9px] font-bold text-muted">training.itsnotgossip.org</span>
        </div>
        <Image src="/images/training-screenshot.jpg" alt="A step from the free online training" width={812} height={461} sizes="300px" className="block h-auto w-full" />
      </div>
      {tag && (
        <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-pink px-3 py-1.5 text-xs font-black text-white shadow-[0_8px_18px_rgba(169,77,136,.35)]">
          <Award size={14} strokeWidth={2.4} /> Free · 20 mins
        </span>
      )}
    </div>
  );
}

export function TrainingCard() {
  return (
    <div className="rounded-[28px] bg-blush p-3">
      <TrainingShot />
      <div className="flex flex-col items-center px-5 pb-5 pt-6 text-center">
        <p className="m-0 mb-2 text-xl font-black text-ink">Free salon training</p>
        <p className="m-0 mb-5 text-[15px] leading-relaxed">Around 20 minutes online, with a certificate for you and your salon.</p>
        <Button href={site.trainingUrl} className="!px-6 !py-3 !text-base">Start free training <ArrowRight /></Button>
      </div>
    </div>
  );
}

// The same promotion as a slim, full-width bar.
export function TrainingBar() {
  return (
    <div className="flex flex-col gap-6 rounded-[28px] bg-blush p-3 md:flex-row md:items-center md:pr-10">
      <TrainingShot className="h-[150px] md:w-[300px] md:flex-none" tag={false} />
      <div className="min-w-0 flex-1 px-5 md:px-0">
        <p className="m-0 mb-1.5 text-sm font-extrabold uppercase tracking-[.08em] text-pink">Free · 20 minutes · Certificate</p>
        <p className="m-0 mb-1.5 text-2xl font-black text-ink">Free salon training</p>
        <p className="m-0 text-base leading-relaxed">Learn to recognise the signs of domestic abuse and respond with compassion, with a certificate for you and your salon.</p>
      </div>
      <div className="px-5 pb-5 md:p-0">
        <Button href={site.trainingUrl}>Start free training <ArrowRight /></Button>
      </div>
    </div>
  );
}

// "If you're in danger" box at the top of each support guide.
export function EmergencyPanel() {
  return (
    <div className="mb-12 rounded-[28px] bg-ink p-7 text-white sm:p-9">
      <p className="m-0 mb-1 text-sm font-extrabold uppercase tracking-[.08em] text-pink-pale">If you are in immediate danger</p>
      <a href="tel:999" className="mb-6 inline-block text-[44px] font-black leading-none tracking-[-0.01em] text-white no-underline hover:text-pink-pale">Call 999</a>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl bg-white/10 p-5">
          <p className="m-0 mb-1 text-lg font-black">Can’t speak?</p>
          <p className="m-0 text-[15px] leading-relaxed text-lilac-200">Dial 999, then press <strong className="text-white">55</strong> when asked. The police will respond.</p>
        </div>
        <div className="rounded-2xl bg-white/10 p-5">
          <p className="m-0 mb-1 text-lg font-black">Can’t call?</p>
          <p className="m-0 text-[15px] leading-relaxed text-lilac-200">You can text 999 if you’ve registered with the emergency SMS service. To register, text <strong className="text-white">REGISTER</strong> to 999.</p>
        </div>
      </div>
    </div>
  );
}

// Tips for using the site safely, in the support guides' sidebar.
export function StaySafeCard() {
  return (
    <div className="rounded-[28px] bg-lilac p-8">
      <p className="m-0 mb-3 text-xl font-black text-ink">Staying safe online</p>
      <ul className="m-0 flex list-none flex-col gap-3 p-0 text-[15px] leading-relaxed">
        <li><strong className="text-ink">Leave quickly:</strong> press the Quick exit button, or Esc twice, to switch to another website straight away.</li>
        <li><strong className="text-ink">Cover your tracks:</strong> a private or incognito window won’t save this visit in your history.</li>
        <li><strong className="text-ink">Use a safe device</strong> if you think someone may be checking your phone or computer.</li>
      </ul>
    </div>
  );
}

// Body content in Markdown with the help sidebar alongside.
export function ContentWithSidebar({ html, children, aside, before, prose = "" }: { html?: string; children?: ReactNode; aside?: ReactNode; before?: ReactNode; prose?: string }) {
  return (
    <section className="px-6 py-20 md:py-24">
      <Container className="grid gap-14 lg:grid-cols-[minmax(0,1fr)_340px]">
        <div className="min-w-0 max-w-[780px]">
          {before}
          {html && <div className={`prose ${prose}`} dangerouslySetInnerHTML={{ __html: html }} />}
          {children}
        </div>
        <aside className="flex flex-col gap-5 lg:sticky lg:top-[124px] lg:self-start">
          {aside ?? (<><NeedHelpCard /><TrainingCard /></>)}
        </aside>
      </Container>
    </section>
  );
}
