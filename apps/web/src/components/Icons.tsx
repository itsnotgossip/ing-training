// Simple line icons used across the site (decorative unless labelled).
type P = { size?: number; className?: string; strokeWidth?: number };
const base = (size: number) => ({ width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true });

export const ArrowRight = ({ size = 18, className, strokeWidth = 2.5 }: P) => (
  <svg {...base(size)} strokeWidth={strokeWidth} className={className}><path d="M5 12h14M13 6l6 6-6 6" /></svg>
);
export const Close = ({ size = 14, className, strokeWidth = 3 }: P) => (
  <svg {...base(size)} strokeWidth={strokeWidth} className={className}><path d="M18 6 6 18M6 6l12 12" /></svg>
);
export const Heart = ({ size = 16, className }: P) => (
  <svg {...base(size)} strokeWidth={2.2} className={className}><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8z" /></svg>
);
export const User = ({ size = 24, className }: P) => (
  <svg {...base(size)} strokeWidth={2} className={className}><circle cx="12" cy="8" r="4" /><path d="M4 21c0-4 3.6-6.5 8-6.5s8 2.5 8 6.5" /></svg>
);
export const Award = ({ size = 24, className, strokeWidth = 2.2 }: P) => (
  <svg {...base(size)} strokeWidth={strokeWidth} className={className}><circle cx="12" cy="9" r="6" /><path d="m8.5 14-1.5 8 5-3 5 3-1.5-8" /></svg>
);
export const Clock = ({ size = 16, className }: P) => (
  <svg {...base(size)} strokeWidth={2.2} className={className}><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>
);
export const Check = ({ size = 14, className }: P) => (
  <svg {...base(size)} strokeWidth={3} className={className}><path d="M20 6 9 17l-5-5" /></svg>
);
export const Plus = ({ size = 16, className }: P) => (
  <svg {...base(size)} strokeWidth={3} className={className}><path d="M12 5v14M5 12h14" /></svg>
);
export const Eye = ({ size = 30, className }: P) => (
  <svg {...base(size)} strokeWidth={2} className={className}><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" /><circle cx="12" cy="12" r="3" /></svg>
);
export const Chat = ({ size = 30, className }: P) => (
  <svg {...base(size)} strokeWidth={2} className={className}><path d="M4 5h16v11H9l-5 4z" /><path d="M9 10h6" /></svg>
);
export const Scissors = ({ size = 24, className }: P) => (
  <svg {...base(size)} strokeWidth={2} className={className}><circle cx="6" cy="6" r="3" /><circle cx="6" cy="18" r="3" /><path d="M20 4 8.1 15.9M14.5 14.5 20 20M8.1 8.1 12 12" /></svg>
);
export const Phone = ({ size = 22, className }: P) => (
  <svg {...base(size)} strokeWidth={2} className={className}><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z" /></svg>
);
export const Mail = ({ size = 22, className }: P) => (
  <svg {...base(size)} strokeWidth={2} className={className}><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></svg>
);
export const MapPin = ({ size = 22, className }: P) => (
  <svg {...base(size)} strokeWidth={2} className={className}><path d="M12 21s7-6.2 7-11.5a7 7 0 0 0-14 0C5 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></svg>
);
export const Facebook = ({ size = 18, className }: P) => (
  <svg {...base(size)} fill="currentColor" stroke="none" className={className}><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" /></svg>
);
export const Instagram = ({ size = 18, className }: P) => (
  <svg {...base(size)} strokeWidth={2} className={className}><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r=".5" /></svg>
);
export const Menu = ({ size = 24, className }: P) => (
  <svg {...base(size)} strokeWidth={2.5} className={className}><path d="M4 7h16M4 12h16M4 17h16" /></svg>
);
export const Play = ({ size = 16, className }: P) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}><path d="M8 5v14l11-7z" /></svg>
);
export const ChevronDown = ({ size = 14, className, strokeWidth = 3 }: P) => (
  <svg {...base(size)} strokeWidth={strokeWidth} className={className}><path d="m6 9 6 6 6-6" /></svg>
);
export const Users = ({ size = 22, className }: P) => (
  <svg {...base(size)} strokeWidth={2.2} className={className}><circle cx="9" cy="8" r="3.5" /><path d="M2.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6" /><path d="M16 4.6a3.5 3.5 0 0 1 0 6.8M18 14.3c2.1.7 3.5 2.8 3.5 5.7" /></svg>
);
export const Gift = ({ size = 22, className }: P) => (
  <svg {...base(size)} strokeWidth={2.2} className={className}><rect x="3" y="8" width="18" height="5" rx="1" /><path d="M5 13v8h14v-8M12 8v13M12 8S10.5 3 8 3.5 7 8 12 8zM12 8s1.5-5 4-4.5S17 8 12 8z" /></svg>
);
export const ArrowDown = ({ size = 18, className, strokeWidth = 2.5 }: P) => (
  <svg {...base(size)} strokeWidth={strokeWidth} className={className}><path d="M12 5v14M6 13l6 6 6-6" /></svg>
);
// Salon icons used in the empty bubbles on the Wall of Solidarity.
export const Comb = ({ size = 24, className }: P) => (
  <svg {...base(size)} strokeWidth={2} className={className}><rect x="3" y="7" width="18" height="4" rx="1" /><path d="M5.5 11v6M9 11v6M12.5 11v6M16 11v6M19.5 11v4" /></svg>
);
export const NailPolish = ({ size = 24, className }: P) => (
  <svg {...base(size)} strokeWidth={2} className={className}><path d="M10 3h4v5h-4z" /><rect x="7" y="8" width="10" height="13" rx="2.5" /><path d="M10 13h4" /></svg>
);
export const Lipstick = ({ size = 24, className }: P) => (
  <svg {...base(size)} strokeWidth={2} className={className}><path d="M8 21h8v-8H8zM8 13h8M10 13V7.5L14 4v9" /></svg>
);
export const HandMirror = ({ size = 24, className }: P) => (
  <svg {...base(size)} strokeWidth={2} className={className}><circle cx="12" cy="9" r="6" /><path d="M12 15v7M9.5 6.5a3 3 0 0 1 2.5-1" /></svg>
);
export const Sparkle = ({ size = 24, className }: P) => (
  <svg {...base(size)} strokeWidth={2} className={className}><path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9zM19 17v4M17 19h4" /></svg>
);
export const Devices = ({ size = 22, className }: P) => (
  <svg {...base(size)} strokeWidth={2} className={className}><rect x="2" y="4" width="14" height="10" rx="1.5" /><path d="M6 18h6M9 14v4" /><rect x="17" y="8" width="5" height="11" rx="1.2" /></svg>
);
