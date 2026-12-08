// Shared Tailwind class strings, styled to match the main website (apps/web).
//
// These live in a plain module rather than in a component file so that both
// server and client components can import them. Exporting a constant from a
// "use client" file and importing it into a server component hands back a
// client reference stub, not the string.

export const inputClass =
  "w-full rounded-2xl border-2 border-lilac-300 bg-white px-4 py-3 text-body outline-none transition focus:border-purple placeholder:text-muted/60";

export const labelClass = "mb-1.5 block text-[15px] font-extrabold text-ink";

const pillBase =
  "inline-flex cursor-pointer items-center justify-center gap-2.5 rounded-full px-7 py-3.5 text-[17px] font-extrabold transition-colors disabled:cursor-not-allowed disabled:opacity-50";

// Full-width purple button used inside forms.
export const primaryBtnClass = `${pillBase} w-full bg-purple text-white shadow-[0_10px_24px_rgba(126,99,156,.3)] hover:bg-purple-dark disabled:hover:bg-purple`;

// Pink pill: the main call to action, as on the main website.
export const pillBtnClass = `${pillBase} bg-pink text-white shadow-[0_10px_24px_rgba(169,77,136,.28)] hover:bg-pink-dark disabled:hover:bg-pink`;

// Purple pill, for actions that sit alongside or below the pink one.
export const purplePillBtnClass = `${pillBase} bg-purple text-white shadow-[0_10px_24px_rgba(126,99,156,.3)] hover:bg-purple-dark disabled:hover:bg-purple`;

// Quiet pill on a white or lilac background.
export const lilacPillBtnClass = `${pillBase} bg-lilac text-ink hover:text-purple`;

// The one white box used for module content, quiz questions, surveys and the
// dashboard cards, so every panel on the site shares a border and shadow.
export const cardClass =
  "rounded-[28px] border-2 border-line bg-white shadow-[0_18px_44px_rgba(69,51,87,.08)]";
