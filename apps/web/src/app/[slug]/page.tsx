import { notFound } from "next/navigation";
import { AuthorBox, PostBanner } from "@/components/Post";
import { ContentWithSidebar, NewsSection } from "@/components/Sections";
import { formatDate, getPost, getPosts, getTeamMember } from "@/lib/content";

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
  const author = getTeamMember(post.author);
  return {
    title: post.title,
    description: post.description.slice(0, 160),
    alternates: { canonical: `/${post.slug}/` },
    authors: author ? [{ name: author.name }] : undefined,
    openGraph: { type: "article", title: post.title, publishedTime: post.date, images: post.image ? [post.image] : undefined },
  };
}

const readingMinutes = (html: string) => Math.max(1, Math.round(html.replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length / 220));

export default async function PostPage({ params }: Props) {
  const post = getPost((await params).slug);
  if (!post) notFound();
  const author = getTeamMember(post.author);
  const others = getPosts().filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <article>
      <PostBanner
        eyebrow={post.categories.join(" · ")}
        title={post.title}
        image={post.image}
        author={author}
        meta={<><time dateTime={post.date}>{formatDate(post.date)}</time> · {readingMinutes(post.html)} min read</>}
      />
      <ContentWithSidebar html={post.html}>{author && <AuthorBox author={author} />}</ContentWithSidebar>
      <NewsSection posts={others} title="More news" latestLabel={false} />
    </article>
  );
}
