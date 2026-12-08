"use client";

import Image from "next/image";
import { useState } from "react";
import type { TeamMember } from "@/lib/content";
import { Button } from "./Button";
import { ArrowRight } from "./Icons";
import { Modal } from "./Modal";

// Team cards on the About page. Each opens a pop-up with the full bio.
export function TeamGrid({ team }: { team: TeamMember[] }) {
  const [openSlug, setOpenSlug] = useState<string | null>(null);
  const member = team.find((m) => m.slug === openSlug);

  return (
    <>
      <div className="grid gap-6 [grid-template-columns:repeat(auto-fit,minmax(min(320px,100%),1fr))]">
        {team.map((m) => (
          <button
            key={m.slug}
            type="button"
            onClick={() => setOpenSlug(m.slug)}
            className="card-hover group flex cursor-pointer flex-col rounded-[32px] border-0 bg-lilac p-3 text-left font-[inherit]"
          >
            {m.image && (
              <span className="relative block aspect-[4/3] w-full overflow-hidden rounded-[22px] bg-lilac-200">
                <Image src={m.image} alt="" fill sizes="(max-width: 768px) 90vw, 380px" className="object-cover" style={{ objectPosition: m.imagePosition ?? "top" }} />
              </span>
            )}
            <span className="block px-5 pb-5 pt-6">
              <span className="mb-1 block text-2xl font-black text-ink">{m.name}</span>
              {m.role && <span className="mb-1 block font-extrabold text-pink">{m.role}</span>}
              <span className="mt-3 inline-flex items-center gap-2 font-extrabold text-purple transition-colors group-hover:text-purple-dark">
                Read more about {m.name.split(" ")[0]} <ArrowRight />
              </span>
            </span>
          </button>
        ))}
      </div>
      {member && (
        <Modal title={member.name} onClose={() => setOpenSlug(null)} width="max-w-[920px]">
          <div className="grid overflow-hidden rounded-3xl bg-white shadow-[0_40px_90px_rgba(0,0,0,.4)] md:grid-cols-[320px_minmax(0,1fr)]">
            {member.image && (
              <div className="p-3 md:pr-0">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[18px] bg-lilac-200 md:aspect-auto md:h-full md:min-h-[360px]">
                  <Image src={member.image} alt={member.name} fill sizes="(max-width: 768px) 90vw, 320px" className="object-cover" style={{ objectPosition: member.imagePosition ?? "top" }} />
                </div>
              </div>
            )}
            <div className="max-h-[70vh] overflow-y-auto p-8 md:p-10">
              <h2 className="m-0 mb-1 text-3xl font-black text-ink">{member.name}</h2>
              {member.role && <p className="m-0 font-extrabold text-pink">{member.role}</p>}
              <div className="prose mt-5 !text-base" dangerouslySetInnerHTML={{ __html: member.shortBioHtml }} />
              <div className="mt-7">
                <Button href={`/team/${member.slug}/`} variant="purple">See {member.name.split(" ")[0]}&apos;s page and posts <ArrowRight /></Button>
              </div>
            </div>
          </div>
        </Modal>
      )}
    </>
  );
}
