import { notFound } from "next/navigation";
import { PostCard } from "@/components/Post";
import { Container, SplitBanner, TrainingBar } from "@/components/Sections";
import { getPostsBy, getTeam, getTeamMember } from "@/lib/content";
import { seo } from "@/lib/meta";

// One page per team member, at the same address as on WordPress
// (/team/sarah-morran/). Shows their bio and the news posts they wrote.
export const dynamicParams = false;
export function generateStaticParams() {
  return getTeam().map((m) => ({ slug: m.slug }));
}

type Props = { params: Promise<{ slug: string }> };

// The first sentence or two of the bio, for the banner.
function snippet(html: string) {
  const text = html.replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();
  const sentences = text.match(/[^.!?]+[.!?]+/g) ?? [text];
  let out = "";
  for (const s of sentences) {
    out += s;
    if (out.length > 140) break;
  }
  return out.trim();
}

export async function generateMetadata({ params }: Props) {
  const m = getTeamMember((await params).slug);
  if (!m) return {};
  return seo(`/team/${m.slug}/`, `${m.name}${m.role ? `, ${m.role}` : ""}`, snippet(m.summaryHtml).slice(0, 160), {
    type: "profile",
    ...(m.image || m.avatar ? { images: [(m.image || m.avatar) as string] } : {}),
  });
}

export default async function TeamMemberPage({ params }: Props) {
  const member = getTeamMember((await params).slug);
  if (!member) notFound();
  const posts = getPostsBy(member.slug);
  const first = member.name.split(" ")[0];

  return (
    <>
      <SplitBanner eyebrow="Meet the team" title={member.name} image={member.image} imagePosition={member.imagePosition ?? "top"}>
        {member.role && <p className="m-0 mt-3 text-xl font-extrabold text-pink">{member.role}</p>}
        <p className="m-0 mt-5 max-w-[520px] text-lg leading-[1.5]">{snippet(member.summaryHtml)}</p>
      </SplitBanner>
      <section className="px-6 py-20 md:py-24">
        <Container>
          <div className="grid gap-x-16 gap-y-6 lg:grid-cols-[minmax(0,340px)_minmax(0,1fr)]">
            <h2 className="m-0 text-[clamp(32px,3.4vw,44px)] font-black leading-[1.1] tracking-[-0.01em] text-ink">About {first}</h2>
            <div className="prose max-w-[760px]" dangerouslySetInnerHTML={{ __html: member.html }} />
          </div>
          <div className="mt-16">
            <TrainingBar />
          </div>
        </Container>
      </section>
      {posts.length > 0 && (
        <section className="px-6 pb-[120px]">
          <Container>
            <h2 className="m-0 mb-9 text-[clamp(32px,3.4vw,44px)] font-black leading-[1.1] tracking-[-0.01em] text-ink">Posts by {first}</h2>
            <div className="grid gap-6 [grid-template-columns:repeat(auto-fill,minmax(min(320px,100%),1fr))]">
              {posts.map((p) => <PostCard key={p.slug} post={p} headingLevel="h3" />)}
            </div>
          </Container>
        </section>
      )}
    </>
  );
}
