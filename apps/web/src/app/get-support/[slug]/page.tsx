import { notFound } from "next/navigation";
import { buttonBase, buttonStyles, Eyebrow } from "@/components/Button";
import { ArrowDown } from "@/components/Icons";
import { ScrollLink } from "@/components/ScrollLink";
import { Container, ContentWithSidebar, EmergencyPanel, PageBanner, StaySafeCard, TrainingCard } from "@/components/Sections";
import { SupportDirectory } from "@/components/Support";
import { getPage, getSupportServices } from "@/lib/content";
import { pageMetadata } from "@/lib/meta";

const slugs = ["im-worried-about-myself", "worried-about-someone", "salon-professionals"];

export const dynamicParams = false;
export function generateStaticParams() {
  return slugs.map((slug) => ({ slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  return pageMetadata(getPage(`get-support/${slug}`), `/get-support/${slug}/`);
}

// A support guide: banner, the emergency box and the guide's advice, then the
// support services it lists (from content/support-services.md).
export default async function SupportPage({ params }: Props) {
  const { slug } = await params;
  if (!slugs.includes(slug)) notFound();
  const page = getPage(`get-support/${slug}`);
  const { areas, services } = getSupportServices();
  const listed =
    page.services === "all"
      ? services
      : (page.services ?? []).flatMap((p) => {
          const s = services.find((x) => x.id === p.id);
          return s ? [{ ...s, description: p.description ?? s.description }] : [];
        });

  return (
    <>
      <PageBanner eyebrow={page.eyebrow} title={page.title} introHtml={page.introHtml} image={page.image} imagePosition={page.imagePosition} imageOnMobile={false}>
        {listed.length > 0 && (
          <ScrollLink to="services" className={`${buttonBase} ${buttonStyles.pink} mt-8`}>
            Find support services <ArrowDown />
          </ScrollLink>
        )}
      </PageBanner>
      <ContentWithSidebar html={page.html} prose="guide" before={<EmergencyPanel />} aside={<><StaySafeCard /><TrainingCard /></>} />
      {listed.length > 0 && (
        <section id="services" className="scroll-mt-[100px] bg-lilac px-6 py-20 md:py-24">
          <Container>
            <div className="mb-10 max-w-[720px]">
              <Eyebrow>Get support</Eyebrow>
              <h2 className="m-0 mb-3 text-[clamp(32px,3.4vw,44px)] font-black leading-[1.1] tracking-[-0.01em] text-ink">
                {page.services === "all" ? "Support services" : "Where to get help"}
              </h2>
              <p className="m-0 text-lg leading-[1.55]">On a phone, tap a number to call. If you are in immediate danger, always call 999.</p>
            </div>
            <SupportDirectory areas={areas} services={listed} />
          </Container>
        </section>
      )}
      <div className="h-24" />
    </>
  );
}
