import Image from "next/image";
import Link from "next/link";
import { Button, Eyebrow } from "@/components/Button";
import { ArrowRight } from "@/components/Icons";
import { Container, DonateBand, NeedHelpCard, PageBanner } from "@/components/Sections";

export const metadata = {
  title: "Get Support",
  description: "Whether you're looking for support, worried about someone, or work in a salon, we can help you find what you need.",
  alternates: { canonical: "/get-support/" },
};

const paths = [
  { href: "/get-support/im-worried-about-myself/", title: "I'm worried about myself", text: "You don't need to be certain. Find national and local services that can talk things through in confidence.", image: "/images/content/facing-the-reality.png", bg: "bg-lilac" },
  { href: "/get-support/worried-about-someone/", title: "I'm worried about someone else", text: "What you might be noticing, what you can do, and where to point them when they're ready.", image: "/images/content/Capture-1.png", bg: "bg-blush" },
  { href: "/get-support/salon-professionals/", title: "I work in a salon or the beauty industry", text: "What to do if a client opens up to you, what not to do, and what you might hear.", image: "/images/content/ing-cic.png", bg: "bg-lilac" },
];

export default function GetSupport() {
  return (
    <>
      <PageBanner
        eyebrow="You're in the right place"
        title="Get Support"
        image="/images/content/2-1000x804.png"
        introHtml="<p>Whether you’re looking for support, worried about someone, or work in a salon, we can help you find what you need.</p><p>Not sure if what you’re experiencing counts as abuse? You don’t have to be certain. If something feels wrong, you’re in the right place.</p>"
      />
      <section className="px-6 py-24">
        <Container>
          <div className="mx-auto mb-12 max-w-[640px] text-center">
            <Eyebrow>We can help</Eyebrow>
            <h2 className="m-0 text-[clamp(32px,3.4vw,44px)] font-black leading-[1.1] text-ink">What best describes you?</h2>
          </div>
          <div className="grid gap-6 [grid-template-columns:repeat(auto-fit,minmax(min(300px,100%),1fr))]">
            {paths.map((p) => (
              <Link key={p.href} href={p.href} className={`card-hover flex flex-col rounded-[32px] p-3 text-body no-underline ${p.bg}`}>
                <Image src={p.image} alt="" width={800} height={500} sizes="(max-width: 768px) 90vw, 380px" className="block aspect-[16/10] h-auto w-full rounded-[22px] object-cover" />
                <div className="flex flex-1 flex-col px-5 pb-5 pt-6">
                  <h3 className="m-0 mb-3 text-2xl font-black leading-tight text-ink">{p.title}</h3>
                  <p className="m-0 mb-6 text-base leading-relaxed">{p.text}</p>
                  <span className="mt-auto inline-flex items-center gap-2 font-extrabold text-purple">Find out more <ArrowRight /></span>
                </div>
              </Link>
            ))}
          </div>
          <div className="mt-16 grid items-center gap-8 lg:grid-cols-[minmax(0,1fr)_400px]">
            <div>
              <Eyebrow>We need your help</Eyebrow>
              <h2 className="m-0 mb-4 text-[clamp(28px,3vw,38px)] font-black leading-[1.1] text-ink">Would you like to support this cause?</h2>
              <p className="m-0 mb-7 text-lg leading-[1.65]">Find out more about who we are and how you can get involved.</p>
              <div className="mb-8 flex flex-wrap gap-3">
                <Button href="/about/" variant="purple">About us</Button>
                <Button href="/get-involved/" variant="lilac">Get involved</Button>
              </div>
              <p className="m-0 max-w-[640px] text-[15px] leading-relaxed text-muted">It&apos;s Not Gossip is an awareness and training charity. We do not provide direct crisis support. Please contact the specialist services listed on this site if you need immediate help.</p>
            </div>
            <NeedHelpCard />
          </div>
        </Container>
      </section>
      <DonateBand />
    </>
  );
}
