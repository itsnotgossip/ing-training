import Link from "next/link";
import { safeSalonFormUrl } from "@/lib/safe-salon";
import { purplePillBtnClass } from "@/lib/ui";

// The optional next step after the certificate: a link to the Safe Salon
// Initiative form. Hidden until the form's link is set in lib/safe-salon.ts.
export function SafeSalonInvite({ className = "" }: { className?: string }) {
  if (!safeSalonFormUrl) return null;
  return (
    <div className={`flex flex-col items-center rounded-[28px] bg-lilac p-7 text-center ${className}`}>
      <p className="mb-1 text-sm font-extrabold uppercase tracking-[.08em] text-pink">
        What next?
      </p>
      <h3 className="mb-2 text-xl font-black text-ink">
        Join the Safe Salon Initiative
      </h3>
      <p className="mx-auto mb-5 max-w-md text-[15px] leading-relaxed">
        Let your clients know your salon is a safe place to talk. Request a
        sticker pack, add your business to our Wall of Solidarity, or let us
        feature you on social media.
      </p>
      <Link href={safeSalonFormUrl} className={`${purplePillBtnClass} mt-auto`}>
        Join the Safe Salon Initiative
      </Link>
    </div>
  );
}
