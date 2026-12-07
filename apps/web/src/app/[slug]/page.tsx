import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "@/components/Icons";
import { ContentWithSidebar, DonateBand, NeedHelpCard, PageBanner, TrainingCard } from "@/components/Sections";
import { formatDate, getPost, getPosts } from "@/lib/content";

// News posts live at the root of the site (e.g. /why-were-called-its-not-gossip/),
// matching their old WordPress addresses.
export const dynamicParams = false;
export function generateStaticParams() {
  return getPosts().map((p) => ({ slug: p.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  const post = getPost((await params).slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.description.slice(0, 160),
    alternates: { canonical: `/${post.slug}/` },
    openGraph: { type: "article", title: post.title, publishedTime: post.date, images: post.image ? [post.image] : undefined },
  };
}

export default async function PostPage({ params }: Props) {
  const post = getPost((await params).slug);
  if (!post) notFound();
  const others = getPosts().filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <article>
      <PageBanner eyebrow={post.categories.join(" · ")} title={post.title} image={post.image}>
        <p className="m-0 text-lg font-bold text-muted"><time dateTime={post.date}>{formatDate(post.date)}</time></p>
      </PageBanner>
      <ContentWithSidebar
        html={post.html}
        aside={
          <>
            <NeedHelpCard />
            <TrainingCard />
            <div className="rounded-[28px] bg-lilac p-8">
              <p className="m-0 mb-4 text-xl font-black text-ink">More news</p>
              <ul className="m-0 flex list-none flex-col gap-4 p-0">
                {others.map((p) => (
                  <li key={p.slug}>
                    <Link href={`/${p.slug}/`} className="group flex gap-3 font-extrabold leading-snug text-ink no-underline">
                      {p.image && <Image src={p.image} alt="" width={128} height={96} className="h-14 w-16 flex-none rounded-xl object-cover" />}
                      <span className="group-hover:text-purple">{p.title}</span>
                    </Link>
                  </li>
                ))}
              </ul>
              <Link href="/blog/" className="mt-5 inline-flex items-center gap-2 font-extrabold text-purple no-underline">All news <ArrowRight /></Link>
            </div>
          </>
        }
      />
      <DonateBand />
    </article>
  );
}
