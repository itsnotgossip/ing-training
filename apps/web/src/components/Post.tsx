import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { formatDate, type Post, type TeamMember } from "@/lib/content";
import { ArrowRight, Heart } from "./Icons";
import { Blob, Container } from "./Sections";

// A team member's photo in a circle, or their initials if there is no photo
// of just them.
export function Avatar({ member, size = 52 }: { member: TeamMember; size?: number }) {
  const initials = member.name.split(" ").map((w) => w[0]).join("").slice(0, 2);
  return member.avatar ? (
    <Image src={member.avatar} alt="" width={size * 2} height={size * 2} className="flex-none rounded-full object-cover ring-[3px] ring-white" style={{ width: size, height: size }} />
  ) : (
    <span aria-hidden="true" className="flex flex-none items-center justify-center rounded-full bg-purple font-black text-white ring-[3px] ring-white" style={{ width: size, height: size, fontSize: Math.round(size * 0.36) }}>
      {initials}
    </span>
  );
}

// Banner with text on the left and a picture on the right that fills the
// banner's height, bleeds off the edge of the screen and has a gently curved
// left edge. Used for news posts and team members' pages.
export function SplitBanner({ eyebrow, title, image, imageClassName = "", children }: { eyebrow: string; title: string; image?: string; imageClassName?: string; children?: ReactNode }) {
  return (
    <section className="relative overflow-hidden bg-lilac px-6">
      <Blob className="-left-40 -top-[220px] h-[560px] w-[560px] bg-[#e9d6f2] opacity-90" />
      <Blob className="-bottom-[220px] left-1/4 h-[460px] w-[460px] bg-[#f1c4e0] opacity-70" />
      <Container className="relative flex pb-10 pt-14 lg:min-h-[500px] lg:items-center lg:py-20">
        <div className="min-w-0 lg:w-1/2 lg:pr-12">
          <p className="m-0 mb-5 inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-2 text-sm font-extrabold uppercase tracking-[.04em] text-pink">
            <Heart /> {eyebrow}
          </p>
          <h1 className="m-0 text-[clamp(32px,3.6vw,48px)] font-black leading-[1.08] tracking-[-0.02em] text-ink [text-wrap:balance]">{title}</h1>
          {children}
        </div>
      </Container>
      {image && (
        <div className="relative -mx-6 h-64 sm:h-80 lg:absolute lg:inset-y-0 lg:left-[calc(50%+24px)] lg:right-0 lg:mx-0 lg:h-auto lg:[clip-path:ellipse(100%_140%_at_100%_50%)]">
          <Image src={image} alt="" fill priority sizes="(max-width: 1024px) 100vw, 50vw" className={`object-cover ${imageClassName}`} />
        </div>
      )}
    </section>
  );
}

// News post banner, with the author's byline under the title.
export function PostBanner({ eyebrow, title, image, author, meta }: { eyebrow: string; title: string; image?: string; author?: TeamMember; meta: ReactNode }) {
  return (
    <SplitBanner eyebrow={eyebrow} title={title} image={image}>
      <div className="mt-8 flex items-center gap-3.5">
        {author && <Link href={`/team/${author.slug}/`} aria-label={`About ${author.name}`}><Avatar member={author} /></Link>}
        <div className="min-w-0">
          {author && (
            <p className="m-0 text-[17px] font-black text-ink">
              <Link href={`/team/${author.slug}/`} className="text-ink no-underline transition-colors hover:text-purple">{author.name}</Link>
              {author.role && <span className="font-bold text-pink"> · {author.role}</span>}
            </p>
          )}
          <p className="m-0 mt-0.5 text-[15px] font-bold text-muted">{meta}</p>
        </div>
      </div>
    </SplitBanner>
  );
}

// A news post as a card, for the blog list and team members' pages.
export function PostCard({ post, headingLevel = "h2" }: { post: Post; headingLevel?: "h2" | "h3" }) {
  const H = headingLevel;
  return (
    <Link href={`/${post.slug}/`} className="card-hover flex flex-col rounded-[32px] bg-lilac p-3 text-body no-underline">
      {post.image && <Image src={post.image} alt="" width={800} height={500} sizes="(max-width: 768px) 90vw, 380px" className="block aspect-[16/10] h-auto w-full rounded-[22px] object-cover" />}
      <div className="flex flex-1 flex-col px-5 pb-5 pt-6">
        <p className="m-0 mb-2 text-sm font-extrabold text-pink">{formatDate(post.date)} · {post.categories.join(", ")}</p>
        <H className="m-0 mb-3 text-[22px] font-black leading-[1.25] text-ink">{post.title}</H>
        <p className="m-0 line-clamp-3 text-base leading-relaxed">{post.description}</p>
      </div>
    </Link>
  );
}

// "Written by" box under a news post.
export function AuthorBox({ author }: { author: TeamMember }) {
  return (
    <aside aria-label="About the author" className="mt-14 flex flex-col gap-6 rounded-[28px] bg-lilac p-8 sm:flex-row sm:items-start">
      <Avatar member={author} size={88} />
      <div className="min-w-0">
        <p className="m-0 mb-1 text-sm font-extrabold uppercase tracking-[.08em] text-pink">Written by</p>
        <p className="m-0 text-2xl font-black text-ink">{author.name}</p>
        {author.role && <p className="m-0 mt-0.5 font-extrabold text-purple">{author.role}</p>}
        <div className="prose-intro mt-4 !text-base leading-relaxed" dangerouslySetInnerHTML={{ __html: author.summaryHtml }} />
        <Link href={`/team/${author.slug}/`} className="mt-4 inline-flex items-center gap-2 font-extrabold text-purple no-underline hover:text-purple-dark">More from {author.name.split(" ")[0]} <ArrowRight /></Link>
      </div>
    </aside>
  );
}
