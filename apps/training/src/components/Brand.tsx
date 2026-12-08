// Small pieces copied from the main website (apps/web), so the two sites
// share the same look. Keep them in step with their originals there.

// Soft blurred colour glow used behind lilac sections (apps/web Sections.tsx).
export function Blob({ className }: { className: string }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute rounded-full blur-[80px] ${className}`}
    />
  );
}

// The two glows behind every banner, as on the main website's page banners.
// They sit behind the content: give the banner `relative isolate
// overflow-hidden`.
export function BannerGlows() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 print:hidden">
      <Blob className="-right-[180px] -top-[220px] h-[640px] w-[640px] bg-[#d9c8ee] opacity-90" />
      <Blob className="-bottom-[220px] -left-40 h-[520px] w-[520px] bg-[#f1c4e0] opacity-85" />
    </div>
  );
}

// The white pill with a heart above banner headings (apps/web Button.tsx).
export function HeartPill({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <p
      className={`m-0 mb-5 inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-2 text-sm font-extrabold uppercase tracking-[.04em] text-pink ${className}`}
    >
      <HeartIcon /> {children}
    </p>
  );
}

// The tail under a card that makes it a speech bubble (apps/web
// BubbleTail.tsx). Colour it with a text class matching the card, such as
// "text-lilac". The card needs `relative`.
export function BubbleTail({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 40 32"
      className={`absolute left-14 top-[calc(100%-1px)] h-8 w-10 ${className}`}
    >
      <path d="M0 0H40L8.5 27.5Q0 34.5 0 23.5Z" fill="currentColor" />
    </svg>
  );
}

type IconProps = { size?: number; className?: string };
const stroke = (size: number, width: number) => ({
  width: size,
  height: size,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: width,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
});

export const HeartIcon = ({ size = 16, className }: IconProps) => (
  <svg {...stroke(size, 2.2)} className={className}>
    <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8z" />
  </svg>
);
export const ArrowRightIcon = ({ size = 18, className }: IconProps) => (
  <svg {...stroke(size, 2.5)} className={className}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);
export const PlusIcon = ({ size = 16, className }: IconProps) => (
  <svg {...stroke(size, 3)} className={className}>
    <path d="M12 5v14M5 12h14" />
  </svg>
);
export const ScissorsIcon = ({ size = 24, className }: IconProps) => (
  <svg {...stroke(size, 2)} className={className}>
    <circle cx="6" cy="6" r="3" />
    <circle cx="6" cy="18" r="3" />
    <path d="M20 4 8.1 15.9M14.5 14.5 20 20M8.1 8.1 12 12" />
  </svg>
);
export const AwardIcon = ({ size = 24, className }: IconProps) => (
  <svg {...stroke(size, 2.2)} className={className}>
    <circle cx="12" cy="9" r="6" />
    <path d="m8.5 14-1.5 8 5-3 5 3-1.5-8" />
  </svg>
);
export const TickIcon = ({ size = 14, className }: IconProps) => (
  <svg {...stroke(size, 3)} className={className}>
    <path d="M20 6 9 17l-5-5" />
  </svg>
);
