import { PostCard } from "@/components/Post";
import { Container, PageBanner } from "@/components/Sections";
import { getPosts } from "@/lib/content";
import { openGraph } from "@/lib/meta";

export const metadata = {
  title: "News & events",
  description: "News, events and articles from It's Not Gossip.",
  alternates: { canonical: "/blog/" },
  openGraph: openGraph({ url: "/blog/" }),
};

export default function Blog() {
  const posts = getPosts();
  return (
    <>
      <PageBanner eyebrow="News & events" title="From the blog" image="/images/content/banner-news.jpg" introHtml="<p><strong>Our news, events and thoughts on domestic abuse, salons and the conversations that matter.</strong></p><p>From awareness days and new research to updates on our training, here’s what we’ve been working on and talking about.</p>" />
      <section className="px-6 py-24">
        <Container className="grid gap-6 [grid-template-columns:repeat(auto-fill,minmax(min(320px,100%),1fr))]">
          {posts.map((p) => <PostCard key={p.slug} post={p} />)}
        </Container>
      </section>
    </>
  );
}
