import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { formatDate, type Post, type TeamMember } from "@/lib/content";
import { ArrowRight, Heart } from "./Icons";
import { SplitBanner } from "./Sections";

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
