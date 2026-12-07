"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { nav, site, type NavChild, type NavItem } from "@/lib/site";
import { ChevronDown, Chat, Close, Gift, Heart, Menu, Phone, Scissors, User, Users } from "./Icons";

const icons: Record<string, ReactNode> = {
  myself: <User size={20} />,
  someone: <Chat size={20} />,
  salon: <Scissors size={20} />,
  heart: <Heart size={20} />,
  wall: <Users size={20} />,
  donate: <Gift size={20} />,
};

// Links to the training site and donate page are external; the rest are ours.
const linkProps = (c: { external?: boolean }) => (c.external ? { target: "_blank", rel: "noopener noreferrer" } : {});

export function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  useEffect(() => setOpen(false), [pathname]);
  const isActive = (n: NavItem) =>
    [n.href, ...(n.children ?? []).map((c) => c.href)].some((h) => h.startsWith("/") && pathname.startsWith(h));

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-white">
      <div className="mx-auto flex max-w-[1200px] items-center gap-9 px-6 py-4">
        <Link href="/" aria-label="It's Not Gossip home" className="flex items-center">
          <Image src="/images/logo.png" alt="It's Not Gossip" width={565} height={493} priority className="h-[52px] w-auto sm:h-[60px]" />
        </Link>
        <nav aria-label="Main" className="ml-auto hidden items-center gap-7 text-base font-bold min-[900px]:flex">
          {nav.map((n) =>
            n.children ? (
              <Dropdown key={n.href} item={n} active={isActive(n)} pathname={pathname} />
            ) : (
              <a key={n.href} href={n.href} aria-current={isActive(n) ? "page" : undefined} className={`no-underline transition-colors hover:text-purple ${isActive(n) ? "text-purple" : "text-body"}`}>
                {n.label}
              </a>
            ),
          )}
        </nav>
        <div className="ml-auto flex items-center gap-2.5 min-[900px]:ml-0">
          <a href={site.donateUrl} target="_blank" rel="noopener noreferrer" className="hidden h-11 items-center rounded-full bg-pink px-[22px] text-base font-extrabold text-white no-underline shadow-[0_8px_20px_rgba(169,77,136,.25)] hover:bg-[#953f76] hover:text-white sm:inline-flex">
            Donate
          </a>
          <a href={site.trainingLoginUrl} aria-label="Log in to the Training Hub" className="flex h-11 w-11 flex-none items-center justify-center rounded-full border-2 border-purple text-purple transition-colors hover:bg-purple hover:text-white">
            <User size={21} />
          </a>
          <button type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? "Close menu" : "Open menu"} className="flex h-11 w-11 items-center justify-center rounded-full bg-lilac text-ink min-[900px]:hidden">
            {open ? <Close size={20} /> : <Menu />}
          </button>
        </div>
      </div>
      {open && (
        <nav id="mobile-menu" aria-label="Main" className="max-h-[calc(100dvh-85px)] overflow-y-auto border-t border-line bg-white px-6 pb-6 min-[900px]:hidden">
          <ul className="m-0 flex list-none flex-col p-0">
            {nav.map((n) => (
              <MobileItem key={n.href} item={n} />
            ))}
          </ul>
          <a href={site.donateUrl} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex rounded-full bg-pink px-7 py-3.5 text-[17px] font-extrabold text-white no-underline">Donate</a>
        </nav>
      )}
    </header>
  );
}

// A desktop menu item with a small drop-down panel. It opens on hover, or by
// tabbing to the arrow button and pressing Enter; Escape closes it.
function Dropdown({ item, active, pathname }: { item: NavItem; active: boolean; pathname: string }) {
  const [open, setOpen] = useState(false);
  const wrap = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const id = `menu-${item.href.replace(/\W/g, "")}`;

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => () => clearTimeout(timer.current), []);

  const show = () => {
    clearTimeout(timer.current);
    setOpen(true);
  };
  const hide = () => {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setOpen(false), 160);
  };

  return (
    <div
      ref={wrap}
      className="relative flex items-center gap-1"
      onMouseEnter={show}
      onMouseLeave={hide}
      onBlur={(e) => {
        if (!wrap.current?.contains(e.relatedTarget as Node)) setOpen(false);
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape" && open) {
          setOpen(false);
          button.current?.focus();
        }
      }}
    >
      <a href={item.href} aria-current={pathname === item.href ? "page" : undefined} className={`no-underline transition-colors hover:text-purple ${active || open ? "text-purple" : "text-body"}`}>
        {item.label}
      </a>
      <button
        ref={button}
        type="button"
        aria-expanded={open}
        aria-controls={id}
        aria-label={`${item.label} menu`}
        onClick={() => (open ? setOpen(false) : show())}
        className={`-mr-1 flex h-6 w-6 items-center justify-center rounded-full transition-colors hover:text-purple ${active || open ? "text-purple" : "text-body"}`}
      >
        <ChevronDown size={13} className={`transition-transform duration-300 ${open ? "rotate-180" : ""}`} />
      </button>

      {/* pt-5 bridges the gap so the panel stays open as the pointer moves down */}
      <div
        id={id}
        className={`absolute left-1/2 top-full z-10 -translate-x-1/2 pt-5 transition-[opacity,translate,visibility] duration-200 ${open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-1 opacity-0"}`}
      >
        <div className="w-max min-w-[320px] rounded-3xl border border-line bg-white p-2.5 shadow-[0_24px_48px_-12px_rgba(74,46,111,.25)]">
          <ul className="m-0 flex list-none flex-col gap-1 p-0">
            {item.children!.map((c) => (
              <li key={c.href}>
                <DropdownLink c={c} current={pathname === c.href} />
              </li>
            ))}
          </ul>
          {item.href === "/get-support/" && (
            <a href="tel:999" className="group/sos mt-1.5 flex items-center gap-3 rounded-2xl bg-blush px-4 py-3 text-[15px] font-bold text-ink no-underline transition-colors hover:bg-pink hover:text-white">
              <Phone size={18} className="flex-none text-pink transition-colors group-hover/sos:text-white" />
              In immediate danger? Call 999
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

function DropdownLink({ c, current }: { c: NavChild; current: boolean }) {
  return (
    <a
      href={c.href}
      {...linkProps(c)}
      aria-current={current ? "page" : undefined}
      className="group flex items-center gap-3.5 rounded-2xl p-3 pr-5 no-underline transition-colors hover:bg-lilac"
    >
      <span className={`flex h-11 w-11 flex-none items-center justify-center rounded-full transition-colors ${current ? "bg-purple text-white" : "bg-lilac text-purple group-hover:bg-white"}`}>
        {icons[c.icon]}
      </span>
      <span className="flex flex-col">
        <span className={`whitespace-nowrap text-[16px] font-extrabold leading-snug ${current ? "text-purple" : "text-ink"}`}>{c.label}</span>
        <span className="whitespace-nowrap text-sm font-semibold leading-snug text-body">{c.description}</span>
      </span>
    </a>
  );
}

// A phone-menu item. Items with children fold out to show them.
function MobileItem({ item }: { item: NavItem }) {
  const [open, setOpen] = useState(false);
  if (!item.children)
    return (
      <li className="border-b border-line">
        <a href={item.href} className="block py-4 text-lg font-extrabold text-ink no-underline">{item.label}</a>
      </li>
    );
  const id = `mobile-${item.href.replace(/\W/g, "")}`;
  return (
    <li className="border-b border-line">
      <div className="flex items-center justify-between">
        <a href={item.href} className="block flex-1 py-4 text-lg font-extrabold text-ink no-underline">{item.label}</a>
        <button type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-controls={id} aria-label={`Show ${item.label} pages`} className="flex h-10 w-10 items-center justify-center rounded-full bg-lilac text-purple">
          <ChevronDown size={14} className={`transition-transform duration-300 ${open ? "rotate-180" : ""}`} />
        </button>
      </div>
      {open && (
        <ul id={id} className="m-0 mb-3 flex list-none flex-col gap-1 p-0">
          {item.children.map((c) => (
            <li key={c.href}>
              <a href={c.href} {...linkProps(c)} className="flex items-center gap-3 rounded-2xl px-2 py-2.5 text-base font-bold text-body no-underline">
                <span className="flex h-9 w-9 flex-none items-center justify-center rounded-full bg-lilac text-purple">{icons[c.icon]}</span>
                {c.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </li>
  );
}
