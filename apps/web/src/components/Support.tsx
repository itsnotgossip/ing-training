"use client";

import { useState } from "react";
import type { SupportArea, SupportService } from "@/lib/content";
import { ArrowRight } from "./Icons";

const Phone = ({ size = 18 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z" />
  </svg>
);
const Clock = () => (
  <svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>
);

// One service as a card: name, tags, description, then ways to get in touch.
export function ServiceCard({ service }: { service: SupportService }) {
  const s = service;
  return (
    <article className="flex flex-col rounded-[28px] border-2 border-line bg-white p-7 shadow-[0_14px_36px_rgba(69,51,87,.06)]">
      {s.tags && s.tags.length > 0 && (
        <ul className="m-0 mb-4 flex list-none flex-wrap gap-1.5 p-0">
          {s.tags.map((t) => (
            <li key={t} className={`rounded-full px-2.5 py-1 text-xs font-extrabold ${t === "24/7" ? "bg-pink text-white" : "bg-lilac text-purple-dark"}`}>{t}</li>
          ))}
        </ul>
      )}
      <h3 className="m-0 mb-2 text-xl font-black leading-tight text-ink">{s.name}</h3>
      <p className="m-0 mb-5 text-[15px] leading-relaxed">{s.description}</p>
      {s.note && <p className="m-0 mb-5 rounded-2xl bg-blush px-4 py-3 text-sm font-bold leading-snug text-ink">{s.note}</p>}

      <div className="mt-auto flex flex-col gap-2.5">
        {s.phones?.map((p) => (
          <a
            key={p.number}
            href={`${p.text ? "sms" : "tel"}:${p.number.replace(/\s/g, "")}`}
            className="group flex items-center gap-3 rounded-2xl bg-lilac px-4 py-3 text-ink no-underline transition-colors hover:bg-purple hover:text-white"
          >
            <span className="flex h-9 w-9 flex-none items-center justify-center rounded-full bg-white text-purple"><Phone size={16} /></span>
            <span className="min-w-0">
              <span className="block text-lg font-black leading-tight">{p.number}</span>
              {p.label && <span className="block text-[13px] font-bold opacity-75">{p.label}</span>}
            </span>
          </a>
        ))}
        {s.email && (
          <a href={`mailto:${s.email}`} className="break-all rounded-2xl bg-lilac px-4 py-3 font-extrabold text-ink no-underline transition-colors hover:bg-purple hover:text-white">{s.email}</a>
        )}
        {s.hours && <p className="m-0 mt-1 flex items-start gap-2 text-sm font-bold text-muted"><span className="mt-0.5 flex-none text-purple"><Clock /></span>{s.hours}</p>}
        {s.url && (
          <a href={s.url} target="_blank" rel="noopener noreferrer" className="mt-1 inline-flex items-center gap-2 self-start text-[15px] font-extrabold text-purple no-underline hover:text-purple-dark">
            {s.website ?? "Visit website"} <ArrowRight size={16} />
          </a>
        )}
      </div>
    </article>
  );
}

// The directory: an area filter (when there is more than one area) above a
// grid of service cards.
export function SupportDirectory({ areas, services }: { areas: SupportArea[]; services: SupportService[] }) {
  const used = areas.filter((a) => services.some((s) => s.area === a.id));
  const [area, setArea] = useState<string>("all");
  const groups = (area === "all" ? used : used.filter((a) => a.id === area)).map((a) => ({ area: a, items: services.filter((s) => s.area === a.id) }));

  return (
    <div>
      {used.length > 1 && (
        <div role="group" aria-label="Show services in" className="mb-10 flex flex-wrap gap-2">
          {[{ id: "all", name: "All areas" }, ...used].map((a) => (
            <button
              key={a.id}
              type="button"
              aria-pressed={area === a.id}
              onClick={() => setArea(a.id)}
              className={`cursor-pointer rounded-full border-0 px-5 py-3 text-[15px] font-extrabold transition-colors duration-300 ${area === a.id ? "bg-purple text-white shadow-[0_8px_20px_rgba(126,99,156,.3)]" : "bg-white text-purple-dark hover:bg-lilac-200"}`}
            >
              {a.name}
            </button>
          ))}
        </div>
      )}
      <div className="flex flex-col gap-14">
        {groups.map(({ area: a, items }) => (
          <section key={a.id} aria-labelledby={`area-${a.id}`}>
            {used.length > 1 && (
              <h3 id={`area-${a.id}`} className="m-0 mb-6 flex flex-wrap items-baseline gap-x-3 text-[26px] font-black text-ink">
                {a.name} {a.note && <span className="text-base font-bold text-muted">{a.note}</span>}
              </h3>
            )}
            <div className="fade-in grid gap-5 [grid-template-columns:repeat(auto-fill,minmax(min(300px,100%),1fr))]">
              {items.map((s) => <ServiceCard key={s.id} service={s} />)}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
