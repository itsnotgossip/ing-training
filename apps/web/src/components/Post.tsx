import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import type { TeamMember } from "@/lib/content";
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

// News post banner: text and author on the left, and the post's picture
// filling the banner's height on the right, bleeding off the edge of the
// screen with a curved left edge.
export function PostBanner({ eyebrow, title, image, author, meta }: { eyebrow: string; title: string; image?: string; author?: TeamMember; meta: ReactNode }) {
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
          <div className="mt-8 flex items-center gap-3.5">
            {author && <Avatar member={author} />}
            <div className="min-w-0">
              {author && <p className="m-0 text-[17px] font-black text-ink">{author.name}{author.role && <span className="font-bold text-pink"> · {author.role}</span>}</p>}
              <p className="m-0 mt-0.5 text-[15px] font-bold text-muted">{meta}</p>
            </div>
          </div>
        </div>
      </Container>
      {image && (
        <div className="relative -mx-6 mb-0 h-64 sm:h-80 lg:absolute lg:inset-y-0 lg:left-[calc(50%+24px)] lg:right-0 lg:mx-0 lg:h-auto lg:[clip-path:ellipse(100%_90%_at_100%_50%)]">
          <Image src={image} alt="" fill priority sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
        </div>
      )}
    </section>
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
        <Link href="/about/" className="mt-4 inline-flex items-center gap-2 font-extrabold text-purple no-underline hover:text-purple-dark">Meet the team <ArrowRight /></Link>
      </div>
    </aside>
  );
}
