import Link from "next/link";
import type { ReactNode } from "react";

// Pill buttons from the design. "pink" is the main call to action.
const styles = {
  pink: "bg-pink text-white shadow-[0_10px_24px_rgba(169,77,136,.28)] hover:bg-[#953f76] hover:text-white",
  purple: "bg-purple text-white shadow-[0_10px_24px_rgba(126,99,156,.3)] hover:bg-purple-dark hover:text-white",
  white: "bg-white text-ink hover:text-purple",
  lilac: "bg-lilac text-ink hover:text-purple",
};

export function Button({ href, children, variant = "pink", className = "" }: { href: string; children: ReactNode; variant?: keyof typeof styles; className?: string }) {
  const cls = `inline-flex items-center gap-2.5 rounded-full px-7 py-3.5 text-[17px] font-extrabold no-underline transition-colors ${styles[variant]} ${className}`;
  const external = /^https?:|^mailto:|^tel:/.test(href);
  return external ? (
    <a href={href} className={cls} {...(href.startsWith("http") && !href.includes("itsnotgossip.org") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{children}</a>
  ) : (
    <Link href={href} className={cls}>{children}</Link>
  );
}

export function Eyebrow({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <p className={`m-0 mb-3 text-sm font-extrabold uppercase tracking-[.08em] text-pink ${className}`}>{children}</p>;
}
