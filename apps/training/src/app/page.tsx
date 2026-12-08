import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import {
  ArrowRightIcon,
  AwardIcon,
  BannerGlows,
  Blob,
  BubbleTail,
  HeartIcon,
  HeartPill,
  ScissorsIcon,
  TickIcon,
} from "@/components/Brand";
import { Faq } from "@/components/Faq";
import { LoginForm } from "@/components/LoginForm";
import { pillBtnClass } from "@/lib/ui";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { MODULES } from "@/lib/modules";

const MODULE_COUNT = MODULES.length;

// Speech-bubble cards, styled like "Our approach" on the main website.
const USPS = [
  {
    icon: <ScissorsIcon />,
    title: "Made for salons",
    body: "Built around real salon conversations, disclosures and survivor stories.",
    card: "bg-lilac",
    tail: "text-lilac",
    tile: "bg-purple text-white",
    dark: false,
  },
  {
    icon: <AwardIcon />,
    title: "Certificate included",
    body: "Finish a module and download a certificate for your salon to display.",
    card: "bg-blush",
    tail: "text-blush",
    tile: "bg-pink text-white",
    dark: false,
  },
  {
    icon: <HeartIcon size={24} />,
    title: "By It's Not Gossip",
    body: "Created by the charity turning everyday salon conversations into lifelines.",
    card: "bg-ink text-white",
    tail: "text-ink",
    tile: "bg-pink-pale text-ink",
    dark: true,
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

// The same questions and answers as on the main website (faqs in
// apps/web/src/lib/site.ts).
const FAQS = [
  {
    question: "Who is the training for?",
    answer:
      "Everyone in the hair and beauty industry: hairdressers, barbers, beauty therapists, nail technicians and anyone in a salon who builds trusting relationships with clients.",
  },
  {
    question: "Will it teach me how to intervene?",
    answer:
      "No. It focuses on recognising the signs, listening with empathy and knowing how to signpost clients to specialist support when it’s safe to do so.",
  },
  {
    question: "How long does it take?",
    answer:
      "Around 20 minutes. Your progress saves to your account, so you can stop and pick up again on any device. You get a certificate for yourself and one for your salon.",
  },
  {
    question: "How can I bring It’s Not Gossip to my salon?",
    answer:
      "Our free online training is live now: create an account to start. If you’d like face-to-face training for your salon, please get in touch.",
  },
  {
    question: "Does It’s Not Gossip offer crisis support?",
    answer:
      "No, we’re an awareness and training charity. If you need help, call the National Domestic Abuse Helpline free on 0808 2000 247, or 999 in an emergency.",
  },
];

export default async function Home() {
  // The landing page is public, but stays useful when you are already signed
  // in: the header shows the account navigation and the hero card greets you
  // instead of asking you to log in again.
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  let account: {
    firstName?: string;
    fullName?: string;
    salonName?: string;
    isAdmin?: boolean;
    completedCount: number;
  } | null = null;

  if (user) {
    const [{ data: profile }, { data: progress }] = await Promise.all([
      supabase
        .from("profiles")
        .select("full_name, salon_name, is_admin")
        .eq("id", user.id)
        .single(),
      supabase
        .from("module_progress")
        .select("completed_at")
        .eq("user_id", user.id)
        .not("completed_at", "is", null),
    ]);
    account = {
      firstName: profile?.full_name?.split(" ")[0],
      fullName: profile?.full_name || undefined,
      salonName: profile?.salon_name ?? undefined,
      isAdmin: profile?.is_admin ?? undefined,
      completedCount: (progress ?? []).length,
    };
  }

  const ctaHref = account ? "/dashboard" : "/register";
  const ctaLabel = account ? "Go to my training" : "Start your free training";

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <SiteHeader
        user={
          account
            ? {
                isAdmin: account.isAdmin,
                name: account.fullName,
                email: user?.email,
              }
            : undefined
        }
      />

      <main className="flex-1">
        {/* Hero: lilac with soft glows of colour, as on the main website */}
        <section className="relative isolate overflow-hidden bg-lilac">
          <BannerGlows />
          <div className="site-container grid items-center gap-x-16 gap-y-12 pb-20 pt-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,440px)] lg:pb-24">
            <div>
              <HeartPill>Free training for salon professionals</HeartPill>
              <h1 className="mb-6 text-[clamp(38px,4.4vw,58px)] font-black leading-[1.06] tracking-[-0.025em] text-balance text-ink">
                It&apos;s Not Gossip <span className="text-pink">Training Hub</span>
              </h1>
              <p className="mb-4 max-w-[580px] text-[19px] font-bold leading-[1.5]">
                Your clients talk to you like no one else. This is where salon
                and beauty professionals learn to recognise the signs of
                domestic abuse and respond with compassion.
              </p>
              <p className="mb-8 max-w-[580px] text-[17px] leading-relaxed">
                Work through the modules online at your own pace, in short
                sessions that fit around the salon. Finish one and download a
                certificate for you and your salon to display.
              </p>
              <Link href={ctaHref} className={pillBtnClass}>
                {ctaLabel} <ArrowRightIcon />
              </Link>
            </div>

            <div className="w-full max-w-[440px] justify-self-center lg:justify-self-end">
              <div className="rounded-[28px] bg-white p-8 shadow-[0_30px_70px_rgba(69,51,87,.16)] sm:p-10">
                {account ? (
                  <>
                    <p className="mb-2 text-sm font-extrabold uppercase tracking-[.08em] text-pink">
                      You are logged in as
                    </p>
                    <h2 className="text-[30px] font-black leading-tight tracking-[-0.01em] text-ink">
                      {account.firstName ?? "your account"}
                    </h2>
                    {account.salonName && (
                      <p className="mt-1 text-[15px] text-muted">
                        {account.salonName}
                      </p>
                    )}
                    <div className="mt-6 rounded-[20px] bg-lilac px-5 py-5 text-center">
                      <p className="text-[40px] font-black leading-none tracking-[-0.02em] text-purple">
                        {account.completedCount}
                        <span className="text-muted">
                          {" / "}
                          {MODULE_COUNT}
                        </span>
                      </p>
                      <p className="mt-2 text-[15px] text-body">
                        Modules completed
                      </p>
                    </div>
                    <Link
                      href="/dashboard"
                      className={`${pillBtnClass} mt-6 w-full`}
                    >
                      Go to my dashboard <ArrowRightIcon />
                    </Link>
                  </>
                ) : (
                  <>
                    <h2 className="mb-6 text-[30px] font-black leading-tight tracking-[-0.01em] text-ink">
                      Log in
                    </h2>
                    <Suspense>
                      <LoginForm idPrefix="hero" />
                    </Suspense>
                  </>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Why this training: speech bubbles, as on the main website */}
        <section className="py-[120px]">
          <div className="site-container grid gap-x-6 gap-y-14 pb-8 [grid-template-columns:repeat(auto-fit,minmax(min(280px,100%),1fr))]">
            {USPS.map((u) => (
              <div
                key={u.title}
                className={`relative rounded-[32px] px-9 pb-9 pt-10 ${u.card}`}
              >
                <div
                  className={`mb-6 flex h-16 w-16 items-center justify-center rounded-[20px] ${u.tile}`}
                >
                  {u.icon}
                </div>
                <h2
                  className={`mb-3 text-[28px] font-black leading-tight ${u.dark ? "" : "text-ink"}`}
                >
                  {u.title}
                </h2>
                <p
                  className={`text-[17px] leading-relaxed ${u.dark ? "text-lilac-200" : ""}`}
                >
                  {u.body}
                </p>
                <BubbleTail className={u.tail} />
              </div>
            ))}
          </div>
        </section>

        {/* What you'll learn: on lilac, like the training section of the
            main website's homepage */}
        <section className="relative isolate overflow-hidden bg-lilac py-[120px]">
          <Blob className="-left-[180px] -top-[180px] -z-10 h-[560px] w-[560px] bg-[#e9bfdc] opacity-70" />
          <Blob className="-bottom-[200px] -right-40 -z-10 h-[560px] w-[560px] bg-[#cdb8ea] opacity-80" />
          <div className="site-container grid items-center gap-x-16 gap-y-12 lg:grid-cols-2">
            <div className="relative order-last lg:order-first">
              <Blob className="bottom-[8%] right-[6%] h-[140px] w-[140px] bg-[#e7a9d0] opacity-70 blur-[40px]" />
              <Blob className="left-[4%] top-[10%] h-[120px] w-[120px] bg-[#b9a3d6] opacity-60 blur-[40px]" />
              <Image
                src="/salon-hero.png"
                alt="A stylist drying a client's hair in front of a salon mirror"
                width={1000}
                height={804}
                sizes="(max-width: 1024px) 90vw, 552px"
                className="relative mx-auto block h-auto w-full max-w-[560px] [mask-image:linear-gradient(to_bottom,#000_78%,transparent_100%)]"
              />
            </div>
            <div>
              <h2 className="mb-5 text-[clamp(32px,3.4vw,44px)] font-black leading-[1.1] tracking-[-0.01em] text-ink">
                What you&apos;ll learn
              </h2>
              <p className="mb-8 text-lg leading-[1.55]">
                Salon professionals are in a unique position. Clients share
                things in the chair that they don&apos;t tell anyone else, which
                means you&apos;re often well placed to notice when something
                isn&apos;t right. The training gives you the confidence to
                listen, support and signpost safely.
              </p>
              <ul className="mb-9 flex flex-col gap-3.5">
                {LEARN.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3.5 text-[17px] font-bold leading-snug text-ink"
                  >
                    <span className="mt-px flex h-[26px] w-[26px] flex-none items-center justify-center rounded-full bg-purple text-white">
                      <TickIcon />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
              <Link href={ctaHref} className={pillBtnClass}>
                {ctaLabel} <ArrowRightIcon />
              </Link>
            </div>
          </div>
        </section>

        <Faq items={FAQS} />
      </main>

      <SiteFooter />
    </div>
  );
}
