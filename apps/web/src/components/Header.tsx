"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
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
  // While the full-screen menu is open, the page behind it doesn't scroll.
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);
  const isActive = (n: NavItem) =>
    [n.href, ...(n.children ?? []).map((c) => c.href)].some((h) => h.startsWith("/") && pathname.startsWith(h));

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-white">
      <div className="mx-auto flex max-w-[1200px] items-center gap-9 px-6 py-4">
        <Link href="/" aria-label="It's Not Gossip home" className="flex items-center">
          <Image src="/images/logo.png" alt="It's Not Gossip" width={565} height={493} priority className="h-[52px] w-auto sm:h-[60px]" />
        </Link>
        <DesktopNav pathname={pathname} isActive={isActive} />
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
      {open && <MobileMenu onClose={() => setOpen(false)} />}
    </header>
  );
}

// The desktop menu. Items with children share one drop-down panel: moving
// from one to the next slides the panel across and resizes it while the links
// cross-fade, instead of one panel closing and another opening. Hovering a
// plain link, or leaving the menu, closes it. Each panel also opens by tabbing
// to its arrow and pressing Enter; Escape closes it.
function DesktopNav({ pathname, isActive }: { pathname: string; isActive: (n: NavItem) => boolean }) {
  const dropdowns = nav.filter((n) => n.children);
  const [active, setActive] = useState<string | null>(null);
  const [last, setLast] = useState<string | null>(null);
  const [instant, setInstant] = useState(true);
  const [reduce, setReduce] = useState(false);
  useEffect(() => setReduce(window.matchMedia("(prefers-reduced-motion: reduce)").matches), []);
  const [geo, setGeo] = useState<Record<string, { center: number; w: number; h: number }>>({});
  const navRef = useRef<HTMLElement>(null);
  const triggers = useRef<Record<string, HTMLDivElement | null>>({});
  const panels = useRef<Record<string, HTMLDivElement | null>>({});
  const buttons = useRef<Record<string, HTMLButtonElement | null>>({});
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  // Where each trigger sits, and how big each panel's links are.
  useLayoutEffect(() => {
    const measure = () => {
      const next: typeof geo = {};
      for (const d of dropdowns) {
        const t = triggers.current[d.href];
        const p = panels.current[d.href];
        if (t && p) next[d.href] = { center: t.offsetLeft + t.offsetWidth / 2, w: p.offsetWidth, h: p.offsetHeight };
      }
      setGeo(next);
    };
    measure();
    window.addEventListener("resize", measure);
    document.fonts?.ready.then(measure);
    return () => window.removeEventListener("resize", measure);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => setActive(null), [pathname]);
  useEffect(() => () => clearTimeout(timer.current), []);

  const open = (href: string) => {
    clearTimeout(timer.current);
    if (!active) {
      // Opening from closed: appear in place rather than sliding in.
      setInstant(true);
      requestAnimationFrame(() => requestAnimationFrame(() => setInstant(false)));
    }
    setActive(href);
    setLast(href);
  };
  const close = (delay = 160) => {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setActive(null), delay);
  };

  const shown = active ?? last;

  // Moving between menus, the old links fade and slide away quickly, then the
  // new ones fade and slide in just after, so the change is easy to see.
  const ease = "cubic-bezier(.4,0,.2,1)";
  const linksTransition = (isOpen: boolean) => {
    if (reduce) return "opacity 150ms, visibility 150ms";
    if (instant) return "opacity 200ms, translate 200ms, visibility 200ms";
    return isOpen
      ? `left 300ms ${ease}, opacity 260ms ease-out 150ms, translate 380ms cubic-bezier(.2,.8,.2,1) 150ms, visibility 0s`
      : `left 300ms ${ease}, opacity 150ms ease-in, translate 200ms ease-in, visibility 0s linear 150ms`;
  };
  const g = shown ? geo[shown] : undefined;
  const order = dropdowns.map((d) => d.href);
  const slide = instant ? "" : "transition-[height] duration-300 ease-[cubic-bezier(.4,0,.2,1)]";

  return (
    <nav
      ref={navRef}
      aria-label="Main"
      className="relative ml-auto hidden items-center gap-6 text-base font-bold min-[900px]:flex"
      onMouseLeave={() => close()}
      onBlur={(e) => {
        if (!navRef.current?.contains(e.relatedTarget as Node)) setActive(null);
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape" && active) {
          buttons.current[active]?.focus();
          setActive(null);
        }
      }}
    >
      {nav.map((n) => {
        const on = isActive(n);
        if (!n.children)
          return (
            <a key={n.href} href={n.href} onMouseEnter={() => active && close(80)} aria-current={on ? "page" : undefined} className={`no-underline transition-colors hover:text-purple ${on ? "text-purple" : "text-body"}`}>
              {n.label}
            </a>
          );
        const isOpen = active === n.href;
        const id = `menu-${n.href.replace(/\W/g, "")}`;
        const pos = order.indexOf(n.href) - order.indexOf(active ?? n.href);
        return (
          <div key={n.href} ref={(el) => { triggers.current[n.href] = el; }} className="flex items-center gap-0.5" onMouseEnter={() => open(n.href)}>
            <a href={n.href} aria-current={pathname === n.href ? "page" : undefined} className={`no-underline transition-colors hover:text-purple ${on || isOpen ? "text-purple" : "text-body"}`}>
              {n.label}
            </a>
            <button
              ref={(el) => { buttons.current[n.href] = el; }}
              type="button"
              aria-expanded={isOpen}
              aria-controls={id}
              aria-label={`${n.label} menu`}
              onClick={() => (isOpen ? setActive(null) : open(n.href))}
              className={`flex h-6 w-4 items-center justify-center transition-colors hover:text-purple ${on || isOpen ? "text-purple" : "text-body"}`}
            >
              <ChevronDown size={12} className={`transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`} />
            </button>

            {/* This menu's links, laid over the shared panel. They sit here so
                the tab order still runs from the arrow into its links. */}
            <div
              id={id}
              ref={(el) => { panels.current[n.href] = el; }}
              className={`absolute top-full z-20 mt-5 w-max min-w-[300px] p-2 ${isOpen ? "visible opacity-100" : "pointer-events-none invisible opacity-0"}`}
              style={{ left: g ? g.center - g.w / 2 : 0, translate: isOpen || pos === 0 || reduce ? "0 0" : `${pos > 0 ? 40 : -40}px 0`, transition: linksTransition(isOpen) }}
            >
              <ul className="m-0 flex list-none flex-col gap-0.5 p-0">
                {n.children.map((c) => (
                  <li key={c.href}>
                    <DropdownLink c={c} current={pathname === c.href} />
                  </li>
                ))}
              </ul>
              <a href="tel:999" className="group/sos mt-1.5 flex items-center gap-3 rounded-2xl bg-blush px-4 py-2.5 text-[15px] font-bold text-ink no-underline transition-colors hover:bg-pink hover:text-white">
                <Phone size={18} className="flex-none text-pink transition-colors group-hover/sos:text-white" />
                In immediate danger? Call 999
              </a>
            </div>
          </div>
        );
      })}

      {/* The shared panel behind the links. pt-5 bridges the gap below the
          menu so it stays open as the pointer moves down. */}
      <div
        aria-hidden="true"
        className={`motion-reduce:transition-none absolute top-full z-10 pt-5 ${instant ? "transition-[opacity,translate,visibility] duration-200" : "transition-[left,width,opacity,translate,visibility] duration-300 ease-[cubic-bezier(.4,0,.2,1)]"} ${active ? "visible translate-y-0 opacity-100" : "invisible -translate-y-1 opacity-0"}`}
        style={{ left: g ? g.center - g.w / 2 : 0, width: g?.w ?? 0 }}
      >
        <div className={`motion-reduce:transition-none rounded-3xl border border-line bg-white shadow-[0_24px_48px_-12px_rgba(74,46,111,.25)] ${slide}`} style={{ height: g?.h ?? 0 }} />
      </div>
    </nav>
  );
}

function DropdownLink({ c, current }: { c: NavChild; current: boolean }) {
  return (
    <a
      href={c.href}
      {...linkProps(c)}
      aria-current={current ? "page" : undefined}
      className="group flex items-center gap-3 rounded-2xl px-3 py-2.5 pr-5 no-underline transition-colors hover:bg-lilac"
    >
      <span className={`flex h-10 w-10 flex-none items-center justify-center rounded-full transition-colors ${current ? "bg-purple text-white" : "bg-lilac text-purple group-hover:bg-white"}`}>
        {icons[c.icon]}
      </span>
      <span className="flex flex-col">
        <span className={`whitespace-nowrap text-[16px] font-extrabold leading-snug ${current ? "text-purple" : "text-ink"}`}>{c.label}</span>
        <span className="whitespace-nowrap text-sm font-semibold leading-snug text-body">{c.description}</span>
      </span>
    </a>
  );
}

// The phone menu: covers the whole screen, with its own logo and close button
// at the top. The Quick exit button still sits above it.
function MobileMenu({ onClose }: { onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);
  useEffect(() => closeRef.current?.focus(), []);
  return (
    <div id="mobile-menu" role="dialog" aria-modal="true" aria-label="Menu" className="fixed inset-0 z-[80] flex flex-col bg-white min-[900px]:hidden">
      <div className="flex flex-none items-center gap-2.5 border-b border-line px-6 py-4">
        <Link href="/" aria-label="It's Not Gossip home" onClick={onClose} className="mr-auto flex items-center">
          <Image src="/images/logo.png" alt="It's Not Gossip" width={565} height={493} className="h-[52px] w-auto sm:h-[60px]" />
        </Link>
        <a href={site.trainingLoginUrl} aria-label="Log in to the Training Hub" className="flex h-11 w-11 flex-none items-center justify-center rounded-full border-2 border-purple text-purple">
          <User size={21} />
        </a>
        <button ref={closeRef} type="button" onClick={onClose} aria-label="Close menu" className="flex h-11 w-11 items-center justify-center rounded-full bg-lilac text-ink">
          <Close size={20} />
        </button>
      </div>
      <nav aria-label="Main" className="flex-1 overflow-y-auto px-6 pb-28 pt-2">
        <ul className="m-0 flex list-none flex-col p-0">
          {nav.map((n) => (
            <MobileItem key={n.href} item={n} />
          ))}
        </ul>
        <div className="mt-6 flex flex-col gap-3">
          <a href={site.donateUrl} target="_blank" rel="noopener noreferrer" className="flex justify-center rounded-full bg-pink px-7 py-3.5 text-[17px] font-extrabold text-white no-underline hover:text-white">Donate</a>
          <a href="tel:999" className="flex items-center justify-center gap-3 rounded-full bg-blush px-7 py-3.5 text-[16px] font-bold text-ink no-underline">
            <Phone size={18} className="flex-none text-pink" />
            In immediate danger? Call 999
          </a>
        </div>
      </nav>
    </div>
  );
}

// A phone-menu item. Items with children fold out to show them.
function MobileItem({ item }: { item: NavItem }) {
  const [open, setOpen] = useState(false);
  if (!item.children)
    return (
      <li className="border-b border-line">
        <a href={item.href} className="block py-4 text-xl font-extrabold text-ink no-underline">{item.label}</a>
      </li>
    );
  const id = `mobile-${item.href.replace(/\W/g, "")}`;
  return (
    <li className="border-b border-line">
      <div className="flex items-center justify-between">
        <a href={item.href} className="block flex-1 py-4 text-xl font-extrabold text-ink no-underline">{item.label}</a>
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
