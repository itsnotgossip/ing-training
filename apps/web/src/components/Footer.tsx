import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";
import { Facebook, Instagram } from "./Icons";

const linkCls = "text-lilac-200 no-underline hover:text-white";

export function Footer() {
  return (
    <footer className="bg-ink px-6 pb-8 pt-[72px] text-lilac-200">
      <div className="mx-auto max-w-[1200px]">
        <div className="grid gap-10 border-b border-white/15 pb-12 [grid-template-columns:repeat(auto-fit,minmax(200px,1fr))]">
          <div>
            <Image src="/images/logo-white.png" alt="It's Not Gossip" width={565} height={493} className="mb-6 h-[84px] w-auto" />
            <p className="m-0 text-[15px] leading-relaxed">An awareness and training charity. We don&apos;t provide direct crisis support.</p>
          </div>
          <div>
            <h2 className="m-0 mb-4 text-base font-black text-white">Explore</h2>
            <div className="flex flex-col gap-2.5 text-[15px]">
              <a href={site.trainingUrl} className={linkCls}>Training</a>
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
                <a href={site.social.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 hover:text-white"><Facebook /></a>
                <a href={site.social.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 hover:text-white"><Instagram /></a>
              </div>
            </div>
          </div>
        </div>
        <div className="flex flex-wrap justify-between gap-4 pt-7 text-sm text-lilac-300">
          <p className="m-0">© {new Date().getFullYear()} It&apos;s Not Gossip · Registered charity No. {site.charityNumber}</p>
          <p className="m-0"><Link href="/privacy-policy/" className="text-lilac-300 hover:text-white">Privacy policy</Link> · Website by Limely</p>
        </div>
      </div>
    </footer>
  );
}
