import type { ReactNode } from "react";
import { BubbleTail } from "@/components/BubbleTail";
import { buttonBase, buttonStyles } from "@/components/Button";
import { Award, Chat, Gift, Heart, Mail, Users } from "@/components/Icons";
import { ScrollLink } from "@/components/ScrollLink";
import { ContentWithSidebar, NeedHelpCard, PageBanner } from "@/components/Sections";
import { getPage } from "@/lib/content";
import { pageMetadata } from "@/lib/meta";

const page = () => getPage("get-involved");
export const metadata = pageMetadata(page(), "/get-involved/");

type Card = { title: string; html: string };
type Way = { id: string; title: string; html: string; cards: Card[] };

const slug = (s: string) => s.toLowerCase().replace(/&[a-z]+;/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

// A Markdown list where every item is only a link becomes a row of buttons:
// the first pink, the rest lilac.
function linkListsToButtons(html: string) {
  return html.replace(/<ul>\s*((?:<li><a [^>]*>[^<]*<\/a><\/li>\s*)+)<\/ul>/g, (_, items: string) => {
    const links = [...items.matchAll(/<a href="([^"]*)"[^>]*>([^<]*)<\/a>/g)];
    const buttons = links.map(([, href, text], i) => {
      const external = /^https?:/.test(href) && !href.includes("itsnotgossip.org");
      const attrs = external ? ' target="_blank" rel="noopener noreferrer"' : "";
      return `<a href="${href}"${attrs} class="${buttonBase} ${i === 0 ? buttonStyles.pink : buttonStyles.lilac}">${text}</a>`;
    });
    return `<div class="button-row flex flex-wrap gap-3">${buttons.join("")}</div>`;
  });
}

// The words below <!-- end intro --> in content/pages/get-involved.md: each
// ### heading is one way to get involved, and any #### headings inside it
// become cards.
function splitWays(html: string): Way[] {
  return html
    .split(/<h3[^>]*>/)
    .slice(1)
    .map((chunk) => {
      const [title, ...rest] = chunk.split("</h3>");
      const [intro, ...cardChunks] = rest.join("</h3>").split(/<h4[^>]*>/);
      const cards = cardChunks.map((c) => {
        const [t, ...r] = c.split("</h4>");
        return { title: t.trim(), html: r.join("</h4>").trim() };
      });
      return { id: slug(title), title: title.trim(), html: linkListsToButtons(intro.trim()), cards };
    });
}

// The short line and icon on each "jump to" card at the top.
const shortcuts: Record<string, { line: string; icon: ReactNode }> = {
  "train-your-salon": { line: "Free 20-minute training for your team", icon: <Award size={22} /> },
  "take-part-in-our-research": { line: "Surveys and focus groups", icon: <Chat size={22} /> },
  "share-your-story": { line: "Help break the silence", icon: <Heart size={22} /> },
  "support-our-work": { line: "Fundraise, donate or gift a prize", icon: <Gift size={22} /> },
  "partner-with-us": { line: "Sponsorship and volunteering", icon: <Users size={22} /> },
  "spread-the-word": { line: "Follow and share our work", icon: <Mail size={22} /> },
};

const body = "text-lg leading-[1.6] [&_p]:m-0 [&_p+p]:mt-4 [&_.button-row]:mt-6 [&_p+.button-row]:mt-6 [&_.button-row+p]:mt-6 [&_strong]:text-ink";
const H2 = ({ children }: { children: ReactNode }) => (
  <h2 className="m-0 mb-5 text-[clamp(28px,3vw,36px)] font-black leading-[1.15] tracking-[-0.01em] text-ink">{children}</h2>
);

function WaySection({ way, index }: { way: Way; index: number }) {
  const content = (
    <>
      <H2>{way.title}</H2>
      <div className={body} dangerouslySetInnerHTML={{ __html: way.html }} />
      {way.cards.length > 0 && (
        <div className="mt-8 grid gap-4 [grid-template-columns:repeat(auto-fit,minmax(min(220px,100%),1fr))]">
          {way.cards.map((c, i) => (
            <div key={c.title} className={`rounded-[24px] p-6 ${(index + i) % 2 ? "bg-blush" : "bg-lilac"}`}>
              <h3 className="m-0 mb-2 text-xl font-black leading-tight text-ink">{c.title}</h3>
              <div className="text-base leading-[1.55] [&_p]:m-0 [&_p+p]:mt-3" dangerouslySetInnerHTML={{ __html: c.html }} />
            </div>
          ))}
        </div>
      )}
    </>
  );

  // Sharing a story is personal, so it sits in a soft speech bubble.
  if (way.id === "share-your-story")
    return (
      <section id={way.id} className="relative scroll-mt-[110px] rounded-[32px] bg-blush p-8 md:p-10">
        {content}
        <BubbleTail className="text-blush" />
      </section>
    );
  if (way.id === "get-in-touch")
    return (
      <section id={way.id} className="scroll-mt-[110px] rounded-[32px] bg-lilac p-8 md:p-10 [&_.button-row_a+a]:bg-white">
        {content}
      </section>
    );
  return (
    <section id={way.id} className="scroll-mt-[110px]">
      {content}
    </section>
  );
}

export default function GetInvolved() {
  const p = page();
  const ways = splitWays(p.html);
  const jump = ways.filter((w) => shortcuts[w.id]);

  return (
    <>
      <PageBanner eyebrow={p.eyebrow} title={p.title} introHtml={p.introHtml} image={p.image} imagePosition={p.imagePosition} />
      <ContentWithSidebar aside={<NeedHelpCard />}>
        <nav aria-label="Ways to get involved" className="mb-20">
          <ul className="m-0 grid list-none gap-3 p-0 [grid-template-columns:repeat(auto-fill,minmax(min(300px,100%),1fr))]">
            {jump.map((w, i) => (
              <li key={w.id}>
                <ScrollLink to={w.id} className="card-hover flex h-full items-start gap-4 rounded-[24px] bg-lilac p-5 text-body no-underline">
                  <span className={`flex h-11 w-11 flex-none items-center justify-center rounded-full bg-white ${i % 2 ? "text-pink" : "text-purple"}`}>{shortcuts[w.id].icon}</span>
                  <span className="flex flex-col gap-0.5">
                    <span className="text-[17px] font-extrabold leading-snug text-ink">{w.title}</span>
                    <span className="text-[15px] leading-snug">{shortcuts[w.id].line}</span>
                  </span>
                </ScrollLink>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex flex-col gap-20">
          {ways.map((w, i) => (
            <WaySection key={w.id} way={w} index={i} />
          ))}
        </div>
      </ContentWithSidebar>
    </>
  );
}
