"use client";

import { useState, useSyncExternalStore, type ReactNode } from "react";
import type { HelpPage, SupportService } from "@/lib/content";
import { AreaPickerButton, AreaSelect } from "./AreaPicker";
import { buttonBase, buttonStyles, Eyebrow, HeartPill } from "./Button";
import { ArrowDown, ArrowRight, Chat, MapPin, Phone } from "./Icons";
import { ScrollLink } from "./ScrollLink";
import { SupportDirectory } from "./Support";

// The area in the web address (/help/?area=wirral), if there is one.
const noSubscribe = () => () => {};
const areaInAddress = () => new URLSearchParams(window.location.search).get("area") ?? "";

// One way to get in touch: a full-width row with an icon and an arrow.
function ContactRow({ href, icon, title, detail, badge }: { href: string; icon: ReactNode; title: string; detail: string; badge?: string }) {
  const web = href.startsWith("http");
  return (
    <li className="border-t-2 border-line">
      <a href={href} {...(web ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="group flex items-center gap-3.5 px-6 py-3.5 no-underline transition-colors hover:bg-lilac">
        <span className="flex h-11 w-11 flex-none items-center justify-center rounded-full bg-lilac text-purple transition-colors group-hover:bg-purple group-hover:text-white">{icon}</span>
        <span className="min-w-0 flex-1">
          <span className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
            <span className="text-lg font-black leading-tight text-ink underline decoration-pink-bright decoration-2 underline-offset-4">{title}</span>
            {badge && <span className="rounded-full bg-blush px-2.5 py-0.5 text-xs font-extrabold text-pink">{badge}</span>}
          </span>
          <span className="mt-1 block text-[15px] leading-snug text-body">{detail}</span>
        </span>
        <ArrowRight size={20} className="flex-none text-pink transition-transform group-hover:translate-x-1" />
      </a>
    </li>
  );
}

// /help/, the page people reach from a salon sticker (words and dropdown
// choices in content/pages/help.md). Choosing a place shows its local
// services and the right helpline. The choice isn't added to the web address,
// so it doesn't show in the browser history. startArea is the place already
// chosen on an area's own page, such as /help/wirral/.
export function HelpFinder({ page, services, startArea = "" }: { page: HelpPage; services: SupportService[]; startArea?: string }) {
  const fromAddress = useSyncExternalStore(noSubscribe, areaInAddress, () => "");
  const [chosen, setChosen] = useState<string | null>(null);
  const place = page.locations.find((l) => l.id === (chosen ?? (fromAddress || startArea)));
  // An area's own page names it in the heading, until another is chosen.
  const title = place && place.id === startArea ? `${page.title} in ${place.name}` : page.title;

  // Until a place is chosen, the first nation's helpline shows.
  const nation = page.nations.find((n) => n.id === place?.nation) ?? page.nations[0];
  const helpline = services.find((s) => s.id === nation.helpline);

  // Kept short so it fits on one line, such as "National Domestic Abuse
  // Helpline (England)", with "Free, 24/7" beside the number.
  const cost = ["Free", "24/7"].filter((t) => helpline?.tags?.includes(t)).join(", ");
  const helplineDetail = helpline ? `${helpline.name}${helpline.name.includes(nation.name) ? "" : ` (${nation.name})`}` : "";

  const local = place?.area ? services.filter((s) => s.area === place.area) : [];
  // Once we know the nation, leave out the other nations' helplines.
  const otherHelplines = place ? page.nations.filter((n) => n.id !== nation.id).map((n) => n.helpline) : [];
  const national = services.filter((s) => s.area === "national" && !otherHelplines.includes(s.id));
  const areas = [
    ...(place?.area ? [{ id: place.area, name: "Local services" }] : []),
    { id: "national", name: "National and specialist support" },
  ];

  return (
    <>
      <section className="relative overflow-hidden bg-lilac px-4 sm:px-6">
        <div aria-hidden="true" className="pointer-events-none absolute -right-[180px] -top-[220px] h-[640px] w-[640px] rounded-full bg-[#d9c8ee] opacity-90 blur-[80px]" />
        <div aria-hidden="true" className="pointer-events-none absolute -bottom-[220px] -left-40 h-[520px] w-[520px] rounded-full bg-[#f1c4e0] opacity-85 blur-[80px]" />
        <div className="relative mx-auto grid max-w-[1152px] gap-x-16 gap-y-8 pb-6 pt-6 md:pb-7 md:pt-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,460px)] lg:items-center">
          <div className="max-w-[640px] px-2 sm:px-0">
            {page.eyebrow && <HeartPill>{page.eyebrow}</HeartPill>}
            <h1 className="m-0 text-[clamp(34px,4vw,50px)] font-black leading-[1.06] tracking-[-0.025em] text-ink [text-wrap:balance]">{title}</h1>
            <div className="prose-intro mt-4 max-sm:text-[17px] md:mt-5 [text-wrap:pretty]" dangerouslySetInnerHTML={{ __html: page.introHtml }} />

            <div className="mt-6 md:mt-8">
              <label htmlFor="help-area" className="mb-3 block text-[24px] font-black leading-tight text-ink">Where do you need support?</label>
              <div className="flex flex-col gap-3 sm:flex-row">
                <AreaSelect id="help-area" locations={page.locations} value={place?.id ?? ""} onChange={setChosen} />
                <ScrollLink to="services" className={`${buttonBase} ${buttonStyles.pink} h-14 justify-center sm:px-10`}>Get help <ArrowDown /></ScrollLink>
              </div>
            </div>
          </div>

          <div className="max-w-[640px] overflow-hidden rounded-[28px] bg-white shadow-[0_18px_44px_rgba(69,51,87,.12)]">
            <p className="m-0 bg-ink px-6 py-4 text-[16px] leading-normal text-lilac-200 [&_a]:text-white [&_a]:underline [&_a]:underline-offset-2 [&_strong]:text-white" dangerouslySetInnerHTML={{ __html: page.emergencyHtml }} />
            <h2 className="m-0 px-6 pb-4 pt-5 text-[20px] font-black leading-tight text-ink">Contact someone now</h2>
            <ul className="m-0 list-none p-0">
              {helpline?.phones?.map((p) => (
                <ContactRow
                  key={p.number}
                  href={`${p.text ? "sms" : "tel"}:${p.number.replace(/\s/g, "")}`}
                  icon={p.text ? <Chat size={20} /> : <Phone size={20} />}
                  title={`${p.text ? p.label ?? "Text" : "Call"} ${p.number}`}
                  detail={p.text ? helpline.name : helplineDetail}
                  badge={p.text ? undefined : cost}
                />
              ))}
              {nation.chat && <ContactRow href={nation.chat.url} icon={<Chat size={20} />} title={`Chat online with ${nation.chat.name}`} detail={nation.chat.detail} />}
              {nation.directory && <ContactRow href={nation.directory.url} icon={<MapPin size={20} />} title="Find a service near you" detail={nation.directory.detail} />}
            </ul>
          </div>
          {page.safety && <p className="m-0 px-2 text-center text-[15px] md:mt-5 font-bold leading-normal text-ink [text-wrap:balance] lg:col-span-2">{page.safety}</p>}
        </div>
      </section>

      <section id="services" className="scroll-mt-[100px] bg-white px-6 py-16 md:py-20">
        <div className="mx-auto max-w-[1152px]">
          <div className="mb-12 flex flex-col items-start gap-x-10 gap-y-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="min-w-0">
              <Eyebrow>Get support</Eyebrow>
              <h2 aria-live="polite" className="m-0 mb-3 text-[clamp(30px,3.4vw,44px)] font-black leading-[1.1] tracking-[-0.01em] text-ink [text-wrap:balance]">{place ? `Support in ${place.name}` : "National and specialist support"}</h2>
              <p className="m-0 text-lg leading-[1.55]">On a phone, tap a number to call. All of these services are confidential.</p>
              {place && !place.area && nation.directory && (
                <p className="m-0 mt-3 text-lg leading-[1.55]">We don’t list local services for every area yet. <a href={nation.directory.url} target="_blank" rel="noopener noreferrer" className="font-bold underline underline-offset-4">Find a service near you</a>.</p>
              )}
            </div>
            <AreaPickerButton locations={page.locations} value={place?.id ?? ""} onChange={setChosen} className="flex-none" />
          </div>
          <SupportDirectory areas={areas} services={[...local, ...national]} showFilter={false} />
          <p className="mb-0 mt-14 max-w-[720px] text-lg [&_a]:font-bold [&_a]:underline [&_a]:underline-offset-4" dangerouslySetInnerHTML={{ __html: page.someoneElseHtml }} />
        </div>
      </section>
    </>
  );
}
