import { Eyebrow } from "@/components/Button";
import { MarkdownPage } from "@/components/MarkdownPage";
import { TeamGrid } from "@/components/TeamGrid";
import { Container, StatsSection } from "@/components/Sections";
import { getPage, getTeam } from "@/lib/content";
import { pageMetadata } from "@/lib/meta";
import { goals } from "@/lib/site";

const page = () => getPage("about");
export const metadata = pageMetadata(page(), "/about/");

export default function About() {
  const team = getTeam();
  return (
    <MarkdownPage
      page={page()}
      after={
        <>
          <section className="bg-lilac px-6 py-24">
            <Container>
              <div className="mb-12 max-w-[720px]">
                <Eyebrow>What we do</Eyebrow>
                <h2 className="m-0 mb-4 text-[clamp(32px,3.4vw,44px)] font-black leading-[1.1] text-ink">Our goals</h2>
                <p className="m-0 text-lg leading-[1.55]">We work alongside salon professionals and community partners to build awareness, share knowledge and encourage confident and compassionate responses to domestic abuse.</p>
              </div>
              <div className="grid gap-5 [grid-template-columns:repeat(auto-fit,minmax(min(250px,100%),1fr))]">
                {goals.map((g, i) => (
                  <div key={g.title} className="rounded-[28px] bg-white p-8">
                    <p className="m-0 mb-3 text-sm font-black tracking-[.08em] text-pink">0{i + 1}</p>
                    <h3 className="m-0 mb-3 text-[21px] font-black leading-tight text-ink">{g.title}</h3>
                    <p className="m-0 text-base leading-relaxed">{g.text}</p>
                  </div>
                ))}
              </div>
            </Container>
          </section>
          <section className="px-6 py-24">
            <Container>
              <div className="mb-12 text-center">
                <Eyebrow>Who we are</Eyebrow>
                <h2 className="m-0 text-[clamp(32px,3.4vw,44px)] font-black leading-[1.1] text-ink">Meet the team</h2>
              </div>
              <TeamGrid team={team} />
            </Container>
          </section>
          <StatsSection />
          <div className="h-24" />
        </>
      }
    />
  );
}
