import Image from "next/image";
import Link from "next/link";

const SIZES = {
  md: { logo: "h-[52px] w-auto sm:h-[60px]", text: "text-[22px] sm:text-2xl", pad: "pl-3", gap: "gap-3" },
  lg: { logo: "h-[72px] w-auto", text: "text-[28px]", pad: "pl-3.5", gap: "gap-3.5" },
} as const;

// The It's Not Gossip logo, the same size as in the main website's header,
// with the "training hub" wordmark beside it as it appears on the main site.
export function LogoLockup({
  href = "/",
  size = "md",
  hideTextOnMobile = false,
  className = "",
}: {
  href?: string;
  size?: keyof typeof SIZES;
  hideTextOnMobile?: boolean;
  className?: string;
}) {
  const s = SIZES[size];

  return (
    <Link
      href={href}
      className={`flex items-center ${s.gap} ${className}`}
      aria-label="It's Not Gossip Training Hub"
    >
      <Image
        src="/logo.png"
        alt=""
        width={565}
        height={493}
        priority
        className={`shrink-0 ${s.logo}`}
      />
      <span
        aria-hidden="true"
        className={`${hideTextOnMobile ? "hidden sm:flex" : "flex"} flex-col border-l-[3px] border-lilac-300 ${s.pad} ${s.text} font-black lowercase leading-[.95] tracking-[-0.01em] text-pink`}
      >
        <span>training</span>
        <span>hub</span>
      </span>
    </Link>
  );
}
