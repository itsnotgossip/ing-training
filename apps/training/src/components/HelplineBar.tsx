// Helpline message shown at the top of every page, as on the main website.
export function HelplineBar() {
  return (
    <div className="bg-ink text-[13px] leading-snug text-white print:hidden">
      <p className="mx-auto max-w-[1200px] px-6 py-[7px] text-center">
        Need support? National Domestic Abuse Helpline{" "}
        <a
          href="tel:08082000247"
          className="font-extrabold text-pink-pale no-underline hover:text-white"
        >
          0808 2000 247
        </a>{" "}
        (free, 24/7) · In danger call{" "}
        <strong className="text-pink-pale">999</strong>, press 55 if you
        can&apos;t speak
      </p>
    </div>
  );
}
