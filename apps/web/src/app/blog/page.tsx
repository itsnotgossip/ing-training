import Image from "next/image";
import Link from "next/link";
import { Container, DonateBand, PageBanner } from "@/components/Sections";
import { formatDate, getPosts } from "@/lib/content";

export const metadata = {
  title: "News & events",
  description: "News, events and articles from It's Not Gossip.",
  alternates: { canonical: "/blog/" },
};

export default function Blog() {
  const posts = getPosts();
  return (
    <>
      <PageBanner eyebrow="News & events" title="From the blog" introHtml="<p>Our news, events and thoughts on domestic abuse, salons and the conversations that matter.</p>" />
      <section className="px-6 py-24">
        <Container className="grid gap-6 [grid-template-columns:repeat(auto-fill,minmax(min(320px,100%),1fr))]">
          {posts.map((p) => (
            <Link key={p.slug} href={`/${p.slug}/`} className="card-hover flex flex-col rounded-[32px] bg-lilac p-3 text-body no-underline">
              {p.image && <Image src={p.image} alt="" width={800} height={500} sizes="(max-width: 768px) 90vw, 380px" className="block aspect-[16/10] h-auto w-full rounded-[22px] object-cover" />}
              <div className="flex flex-1 flex-col px-5 pb-5 pt-6">
                <p className="m-0 mb-2 text-sm font-extrabold text-pink">{formatDate(p.date)} · {p.categories.join(", ")}</p>
                <h2 className="m-0 mb-3 text-[22px] font-black leading-[1.25] text-ink">{p.title}</h2>
                <p className="m-0 line-clamp-3 text-base leading-relaxed">{p.description}</p>
              </div>
            </Link>
          ))}
        </Container>
      </section>
      <DonateBand />
    </>
  );
}
