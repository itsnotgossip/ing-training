"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { nav, site } from "@/lib/site";
import { Close, Menu, User } from "./Icons";

export function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  useEffect(() => setOpen(false), [pathname]);
  const isActive = (href: string) => href.startsWith("/") && pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-white">
      <div className="mx-auto flex max-w-[1200px] items-center gap-9 px-6 py-4">
        <Link href="/" aria-label="It's Not Gossip home" className="flex items-center">
          <Image src="/images/logo.png" alt="It's Not Gossip" width={565} height={493} priority className="h-[52px] w-auto sm:h-[60px]" />
        </Link>
        <nav aria-label="Main" className="ml-auto hidden items-center gap-7 text-base font-bold min-[900px]:flex">
          {nav.map((n) => (
            <a key={n.href} href={n.href} aria-current={isActive(n.href) ? "page" : undefined} className={`no-underline hover:text-purple ${isActive(n.href) ? "text-purple" : "text-body"}`}>
              {n.label}
            </a>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-2.5 min-[900px]:ml-0">
          <a href={site.donateUrl} target="_blank" rel="noopener noreferrer" className="hidden h-[52px] items-center rounded-full bg-pink px-[26px] text-[17px] font-extrabold text-white no-underline shadow-[0_8px_20px_rgba(169,77,136,.25)] hover:bg-[#953f76] hover:text-white sm:inline-flex">
            Donate
          </a>
          <a href={site.trainingLoginUrl} aria-label="Log in to the Training Hub" className="flex h-[52px] w-[52px] flex-none items-center justify-center rounded-full border-2 border-purple text-purple transition-colors hover:bg-purple hover:text-white">
            <User />
          </a>
          <button type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? "Close menu" : "Open menu"} className="flex h-[52px] w-[52px] items-center justify-center rounded-full bg-lilac text-ink min-[900px]:hidden">
            {open ? <Close size={20} /> : <Menu />}
          </button>
        </div>
      </div>
      {open && (
        <nav id="mobile-menu" aria-label="Main" className="border-t border-line bg-white px-6 pb-6 min-[900px]:hidden">
          <ul className="m-0 flex list-none flex-col p-0">
            {nav.map((n) => (
              <li key={n.href} className="border-b border-line">
                <a href={n.href} className="block py-4 text-lg font-extrabold text-ink no-underline">{n.label}</a>
              </li>
            ))}
          </ul>
          <a href={site.donateUrl} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex rounded-full bg-pink px-7 py-3.5 text-[17px] font-extrabold text-white no-underline">Donate</a>
        </nav>
      )}
    </header>
  );
}
