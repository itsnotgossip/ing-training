import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";
import { Facebook, Instagram } from "./Icons";
import { DonateBand } from "./Sections";

const linkCls = "text-lilac-200 no-underline hover:text-white";

export function Footer() {
  return (
    <footer className="text-lilac-200">
      <DonateBand />
      <div className="bg-ink px-6 pb-8 pt-16">
        <div className="mx-auto max-w-[1152px]">
          <Image src="/images/logo-white.png" alt="It's Not Gossip" width={565} height={493} className="mb-8 h-16 w-auto" />
          <div className="grid gap-x-16 gap-y-10 border-b border-white/15 pb-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.45fr)]">
            <div className="max-w-[420px]">
              <p className="m-0 mb-3 text-[15px] leading-relaxed">We are a new organisation with a mission to empower salon professionals to recognise the signs of domestic violence and support their clients compassionately and effectively.</p>
              <p className="m-0 text-[15px] leading-relaxed">It&apos;s Not Gossip is an awareness and training charity (Registered Charity No. {site.charityNumber}). We do not provide direct crisis support services. If you are in immediate danger, always call 999.</p>
            </div>
            <div className="grid gap-10 sm:grid-cols-3">
              <div>
                <h2 className="m-0 mb-4 text-base font-black text-white">Explore</h2>
                <div className="flex flex-col gap-2.5 text-[15px]">
                  <Link href={site.trainingPage} className={linkCls}>Training</Link>
                  <Link href="/get-involved/" className={linkCls}>Get involved</Link>
                  <Link href="/wall-of-solidarity/" className={linkCls}>Wall of Solidarity</Link>
                  <Link href="/about/" className={linkCls}>About us</Link>
                  <Link href="/blog/" className={linkCls}>News &amp; events</Link>
                </div>
              </div>
              <div>
                <h2 className="m-0 mb-4 text-base font-black text-white">Get support</h2>
                <div className="flex flex-col gap-2.5 text-[15px]">
                  <Link href="/get-support/im-worried-about-myself/" className={linkCls}>I&apos;m worried about myself</Link>
                  <Link href="/get-support/worried-about-someone/" className={linkCls}>I&apos;m worried about someone</Link>
                  <Link href="/get-support/salon-professionals/" className={linkCls}>I work in a salon</Link>
                </div>
              </div>
              <div>
                <h2 className="m-0 mb-4 text-base font-black text-white">Contact</h2>
                <div className="flex flex-col gap-2.5 text-[15px]">
                  <a href={`tel:${site.phone.replace(/\s/g, "")}`} className={linkCls}>{site.phone}</a>
                  <a href={`mailto:${site.email}`} className={linkCls}>{site.email}</a>
                  <div className="mt-1.5 flex gap-2.5">
                    <a href={site.social.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition-colors duration-300 hover:bg-pink hover:text-white"><Facebook /></a>
                    <a href={site.social.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition-colors duration-300 hover:bg-pink hover:text-white"><Instagram /></a>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="flex flex-wrap justify-between gap-4 pt-7 text-sm text-lilac-300">
            <p className="m-0">© {new Date().getFullYear()} It&apos;s Not Gossip · Registered charity No. {site.charityNumber}</p>
            <p className="m-0"><Link href="/privacy-policy/" className="text-lilac-300 hover:text-white">Privacy policy</Link> · <a href="https://www.limely.co.uk/" title="Web Design Chester" target="_blank" rel="noopener" className="text-lilac-300 hover:text-white">Website by Limely</a></p>
          </div>
        </div>
      </div>
    </footer>
  );
}
