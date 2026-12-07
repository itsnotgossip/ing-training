import { site } from "@/lib/site";

export function HelplineBar() {
  return (
    <div className="bg-ink text-[13px] leading-snug text-white">
      <p className="mx-auto max-w-[1200px] px-6 py-[7px] text-center">
        Need support? {site.helpline.name}{" "}
        <a href={`tel:${site.helpline.tel}`} className="font-extrabold text-pink-pale no-underline hover:text-white">{site.helpline.number}</a> (free, 24/7) · In danger call{" "}
        <strong className="text-pink-pale">999</strong>, press 55 if you can&apos;t speak
      </p>
    </div>
  );
}
