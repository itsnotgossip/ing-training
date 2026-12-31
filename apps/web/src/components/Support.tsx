"use client";

import { useId, useState } from "react";
import type { SupportArea, SupportService } from "@/lib/content";
import { ChevronDown } from "./Icons";

const Phone = ({ size = 18 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z" />
  </svg>
);
const Clock = () => (
  <svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>
);

const Globe = () => (
  <svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" /></svg>
);
const Mail = () => (
  <svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></svg>
);

// One service as a card: name, tags, description, then ways to get in touch.
const contactCls = "group flex items-center gap-3 rounded-2xl bg-lilac px-4 py-3 text-ink no-underline transition-colors duration-300 hover:bg-purple hover:text-white";
const iconCls = "flex h-9 w-9 flex-none items-center justify-center rounded-full bg-white text-purple";

export function ServiceCard({ service }: { service: SupportService }) {
  const s = service;
  const hasContact = Boolean(s.phones?.length || s.email);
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
      <p className="m-0 text-[15px] leading-relaxed">{s.description}</p>

      {/* Details: opening hours, and the website when there is also a phone
          or email to put at the bottom. */}
      {(s.hours || (s.url && hasContact)) && (
        <ul className="m-0 mt-4 flex list-none flex-col gap-2 p-0 text-sm font-bold text-muted">
          {s.hours && <li className="flex items-start gap-2"><span className="mt-0.5 flex-none text-purple"><Clock /></span>{s.hours}</li>}
          {s.url && hasContact && (
            <li className="flex items-start gap-2">
              <span className="mt-0.5 flex-none text-purple"><Globe /></span>
              <a href={s.url} target="_blank" rel="noopener noreferrer" className="font-extrabold text-purple no-underline hover:text-purple-dark">{s.website ?? "Visit website"}</a>
            </li>
          )}
        </ul>
      )}
      {s.note && <p className="m-0 mt-4 rounded-2xl bg-blush px-4 py-3 text-sm font-bold leading-snug text-ink">{s.note}</p>}

      {/* Ways to get in touch sit along the bottom, so they line up across a row. */}
      <div className="mt-auto flex flex-col gap-2.5 pt-6">
        {s.phones?.map((p) => (
          <a key={p.number} href={`${p.text ? "sms" : "tel"}:${p.number.replace(/\s/g, "")}`} className={contactCls}>
            <span className={iconCls}><Phone size={16} /></span>
            <span className="min-w-0">
              <span className="block text-lg font-black leading-tight">{p.number}</span>
              {p.label && <span className="block text-[13px] font-bold opacity-75">{p.label}</span>}
            </span>
          </a>
        ))}
        {s.email && (
          <a href={`mailto:${s.email}`} className={contactCls}>
            <span className={iconCls}><Mail /></span>
            <span className="min-w-0 break-all font-black">{s.email}</span>
          </a>
        )}
        {!hasContact && s.url && (
          <a href={s.url} target="_blank" rel="noopener noreferrer" className={contactCls}>
            <span className={iconCls}><Globe /></span>
            <span className="min-w-0 break-all text-lg font-black leading-tight">{s.website ?? "Visit website"}</span>
          </a>
        )}
      </div>
    </article>
  );
}

// The directory: an area filter (when there is more than one area and
// showFilter isn't false) above a grid of service cards.
export function SupportDirectory({ areas, services, showFilter = true }: { areas: SupportArea[]; services: SupportService[]; showFilter?: boolean }) {
  const used = areas.filter((a) => services.some((s) => s.area === a.id));
  const [area, setArea] = useState<string>("all");
  const selectId = useId();
  const options = [{ id: "all", name: "All areas" }, ...used];
  const groups = (area === "all" ? used : used.filter((a) => a.id === area)).map((a) => ({ area: a, items: services.filter((s) => s.area === a.id) }));

  return (
    <div>
      {showFilter && used.length > 1 && (
        // On phones a dropdown, which takes less room than a stack of pills.
        <div className="relative mb-8 sm:hidden">
          <label htmlFor={selectId} className="mb-2 block text-[15px] font-extrabold text-ink">Show services in</label>
          <select
            id={selectId}
            value={area}
            onChange={(e) => setArea(e.target.value)}
            className="h-14 w-full cursor-pointer appearance-none rounded-2xl border-2 border-purple bg-white pl-5 pr-12 text-[17px] font-bold text-ink"
          >
            {options.map((a) => <option key={a.id} value={a.id}>{a.name}</option>)}
          </select>
          <ChevronDown size={18} className="pointer-events-none absolute bottom-[19px] right-5 text-purple" />
        </div>
      )}
      {showFilter && used.length > 1 && (
        <div role="group" aria-label="Show services in" className="mb-10 hidden flex-wrap gap-2 sm:flex">
          {options.map((a) => (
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
