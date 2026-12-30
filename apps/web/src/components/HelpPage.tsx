import type { Metadata } from "next";
import { AreaButton } from "./AreaButton";
import { buttonBase, buttonStyles, Eyebrow } from "./Button";
import { ScrollLink } from "./ScrollLink";
import { Container, PageBanner } from "./Sections";
import { SupportDirectory } from "./Support";
import { getHelpPage, getSupportServices } from "@/lib/content";

// The page reached by scanning a salon sticker (words in
// content/pages/help.md). Kept out of search engines, with a neutral name in
// the browser tab and history.
export function helpMetadata(path: string): Metadata {
  const page = getHelpPage();
  return {
    title: { absolute: page.tabTitle },
    description: "Support and information.",
    alternates: { canonical: path },
    robots: { index: false, follow: false },
    openGraph: { title: page.tabTitle, description: "Support and information.", url: path },
  };
}

const btn = `${buttonBase} w-full justify-center text-center`;
const variants = [buttonStyles.pink, buttonStyles.purple, buttonStyles.purple, buttonStyles.white];

// area: on /help/<area>/, that area's services come first, followed by
// national and specialist support. Without one, every service is listed with
// the area filter.
export function HelpPage({ area }: { area?: string }) {
  const page = getHelpPage();
  const { areas, services } = getSupportServices();
  const local = area ? areas.find((a) => a.id === area) : undefined;
  const shownAreas = local ? [local, ...areas.filter((a) => a.id === "national")] : areas;
  const shown = local ? services.filter((s) => s.area === local.id || s.area === "national") : services;

  return (
    <>
      <PageBanner title={page.title} introHtml={page.introHtml}>
        <p className="m-0 mt-6 max-w-[620px] rounded-[20px] bg-ink px-5 py-4 text-[17px] leading-relaxed text-lilac-200 [&_a]:text-white [&_a]:underline [&_a]:underline-offset-2 [&_strong]:text-white" dangerouslySetInnerHTML={{ __html: page.emergencyHtml }} />
        {page.safety && <p className="m-0 mt-6 max-w-[620px] text-[16px] font-bold leading-relaxed text-ink">{page.safety}</p>}
        <div className="mt-4 grid max-w-[620px] gap-3 sm:grid-cols-2">
          {page.buttons.map((b, i) => {
            const cls = `${btn} ${variants[i % variants.length]}`;
            if (b.area && b.area === local?.id) return <ScrollLink key={b.label} to="services" className={cls}>{b.label}</ScrollLink>;
            if (b.area) return <AreaButton key={b.label} area={b.area} className={cls}>{b.label}</AreaButton>;
            if (b.phone) return <a key={b.label} href={`tel:${b.phone.replace(/\s/g, "")}`} className={cls}>{b.label}</a>;
            return <a key={b.label} href={b.url} target="_blank" rel="noopener noreferrer" className={cls}>{b.label}</a>;
          })}
        </div>
      </PageBanner>
      <section id="services" className="scroll-mt-[100px] bg-white px-6 py-16 md:py-20">
        <Container>
          <div className="mb-10 max-w-[720px]">
            <Eyebrow>Get support</Eyebrow>
            <h2 className="m-0 mb-3 text-[clamp(30px,3.4vw,44px)] font-black leading-[1.1] tracking-[-0.01em] text-ink">Support services</h2>
            <p className="m-0 text-lg leading-[1.55]">On a phone, tap a number to call. All of these services are confidential.</p>
          </div>
          <SupportDirectory areas={shownAreas} services={shown} showFilter={!local} />
          <div className="prose mt-14 max-w-[720px] text-lg">
            {local && <p>Not in {local.name}? <a href="/help/">See support in other areas</a>.</p>}
            <p dangerouslySetInnerHTML={{ __html: page.someoneElseHtml }} />
          </div>
        </Container>
      </section>
    </>
  );
}
