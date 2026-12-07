import Image from "next/image";
import { Eyebrow } from "@/components/Button";
import { MarkdownPage } from "@/components/MarkdownPage";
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
                <p className="m-0 text-lg leading-[1.65]">We work alongside salon professionals and community partners to build awareness, share knowledge and encourage confident and compassionate responses to domestic abuse.</p>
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
              <div className="grid gap-6 [grid-template-columns:repeat(auto-fit,minmax(min(320px,100%),1fr))]">
                {team.map((m) => (
                  <article key={m.slug} className="overflow-hidden rounded-[32px] bg-lilac">
                    {m.image && <Image src={m.image} alt={m.name} width={800} height={800} sizes="(max-width: 768px) 90vw, 380px" className="block aspect-[4/3] h-auto w-full object-cover object-top" />}
                    <div className="p-8">
                      <h3 className="m-0 mb-1 text-2xl font-black text-ink">{m.name}</h3>
                      {m.role && <p className="m-0 mb-3 font-extrabold text-pink">{m.role}</p>}
                      <details className="mt-3">
                        <summary className="inline-flex items-center gap-2 font-extrabold text-purple">Read more</summary>
                        <div className="prose mt-4 !text-base" dangerouslySetInnerHTML={{ __html: m.html }} />
                      </details>
                    </div>
                  </article>
                ))}
              </div>
            </Container>
          </section>
          <StatsSection />
          <div className="h-24" />
        </>
      }
    />
  );
}
