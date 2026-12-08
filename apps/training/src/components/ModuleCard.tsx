import Link from "next/link";
import { ModuleMinutes } from "@/components/ModuleMinutes";
import { CertificateIcon } from "@/components/icons";

export type ModuleCardProps = {
  title: string;
  description: string;
  minutes: number;
  /** Percentage through the module. Ignored unless the status is in-progress. */
  percent?: number;
  status: "not-started" | "in-progress" | "completed";
  /** Omit to render a non-interactive card, used for the sample card. */
  href?: string;
  certificateHref?: string;
};

const STATUS = {
  "not-started": { label: "Not started", cls: "bg-lilac text-purple-dark" },
  "in-progress": { label: "In progress", cls: "bg-blush text-pink" },
  completed: { label: "Completed", cls: "bg-ok-bg text-ok" },
} as const;

export const statusPillCls =
  "inline-flex items-center rounded-full px-3 py-1.5 text-[13px] font-extrabold";

const actionCls =
  "inline-flex items-center gap-2.5 rounded-full bg-purple px-6 py-3 text-base font-extrabold text-white shadow-[0_10px_24px_rgba(126,99,156,.3)] transition-colors hover:bg-purple-dark";
const certCls =
  "relative z-10 inline-flex items-center gap-2 rounded-full bg-pink px-6 py-3 text-base font-extrabold text-white shadow-[0_10px_24px_rgba(169,77,136,.28)] transition-colors hover:bg-pink-dark";
// On a completed card the certificate is the thing people want, so revisiting
// the module drops to a quiet text link rather than a second button.
const revisitCls =
  "text-base font-extrabold text-purple underline decoration-pink-pale decoration-2 underline-offset-4 transition-colors hover:text-purple-dark hover:decoration-purple";
// Turns whichever action carries it into a whole-card click target.
const stretchCls =
  "after:absolute after:inset-0 after:rounded-[28px] after:content-['']";

export function ModuleCard({
  title,
  description,
  minutes,
  percent = 0,
  status,
  href,
  certificateHref,
}: ModuleCardProps) {
  const badge = STATUS[status];
  // An in-progress module reports how far through it the user has got, so the
  // pill carries the number and no separate progress bar is needed.
  const badgeLabel =
    status === "in-progress" ? `${percent}% complete` : badge.label;
  const actionLabel = status === "in-progress" ? "Continue" : "Start module";

  return (
    // When href is set the whole card is the link: the primary action carries
    // an inset ::after overlay, so there is still only one link.
    <div className="relative flex flex-col rounded-[28px] border-2 border-line bg-white p-7 shadow-[0_18px_44px_rgba(69,51,87,.08)] transition focus-within:border-purple hover:-translate-y-1 hover:border-lilac-200 hover:shadow-[0_24px_54px_rgba(69,51,87,.14)] sm:p-9">
      <div className="mb-4 flex flex-wrap items-center gap-4">
        <span className={`${statusPillCls} ${badge.cls}`}>{badgeLabel}</span>
        <ModuleMinutes minutes={minutes} />
      </div>

      <h3 className="text-[26px] font-black leading-tight text-ink">{title}</h3>
      <p className="mt-3 text-[17px] leading-relaxed text-body">{description}</p>

      <div className="mt-auto pt-6">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
          {status === "completed" ? (
            <>
              {certificateHref ? (
                <Link
                  href={certificateHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={certCls}
                >
                  <CertificateIcon />
                  View certificate
                </Link>
              ) : (
                <span className={certCls}>
                  <CertificateIcon />
                  View certificate
                </span>
              )}

              {href ? (
                <Link href={href} className={`${revisitCls} ${stretchCls}`}>
                  Revisit module
                </Link>
              ) : (
                <span className={revisitCls}>Revisit module</span>
              )}
            </>
          ) : href ? (
            <Link href={href} className={`${actionCls} ${stretchCls}`}>
              {actionLabel}
            </Link>
          ) : (
            <span className={actionCls}>{actionLabel}</span>
          )}
        </div>
      </div>
    </div>
  );
}
