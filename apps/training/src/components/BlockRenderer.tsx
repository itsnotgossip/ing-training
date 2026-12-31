import type { Block } from "@/lib/modules/types";
import { Rich, renderInline } from "@/components/Rich";
import { ChevronDownIcon } from "@/components/icons";
import { ExpandableTile } from "@/components/ExpandableTile";
import { AreaServices } from "@/components/AreaServices";
import { cardClass } from "@/lib/ui";

// Purple counterpart to cardClass for the emphasised variants.
const purpleCardClass =
  "rounded-[28px] bg-purple text-white shadow-[0_18px_44px_rgba(69,51,87,.14)]";

const tileTitleClass = "mb-1.5 text-lg font-black leading-snug text-ink";
const tileBodyClass = "text-[15px] leading-relaxed text-body";

export function BlockRenderer({ block }: { block: Block }) {
  switch (block.kind) {
    case "lead":
      return (
        <div className="mb-6 text-xl font-extrabold leading-[1.45] text-ink">
          <Rich text={block.body} />
        </div>
      );

    case "card":
      return (
        <div
          className={`mb-4 p-6 ${
            block.variant === "purple"
              ? purpleCardClass
              : `${cardClass} text-body`
          } ${block.align === "center" ? "text-center" : ""}`}
        >
          <Rich text={block.body} className="mb-3 leading-relaxed last:mb-0" />
        </div>
      );

    case "tiles":
      return (
        <div className="mb-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {block.items.map((item, i) =>
            item.more ? (
              <ExpandableTile
                key={i}
                title={item.title}
                body={item.body}
                more={item.more}
              />
            ) : (
              <div key={i} className={`${cardClass} p-5`}>
                {item.title && <h3 className={tileTitleClass}>{item.title}</h3>}
                <p className={tileBodyClass}>{renderInline(item.body)}</p>
              </div>
            ),
          )}
        </div>
      );

    case "note":
      return (
        <div className="mb-4 rounded-[24px] bg-blush px-6 py-5 leading-relaxed">
          <Rich text={block.body} />
        </div>
      );

    case "quote":
      return (
        <div
          className={`mb-4 p-7 ${
            block.variant === "purple" ? purpleCardClass : cardClass
          }`}
        >
          <blockquote
            className={`text-[21px] font-extrabold leading-[1.4] ${
              block.variant === "purple" ? "text-white" : "text-ink"
            }`}
          >
            “{block.text}”
          </blockquote>
          <cite
            className={`mt-3 block text-sm font-extrabold not-italic ${
              block.variant === "purple" ? "text-pink-pale" : "text-pink"
            }`}
          >
            {block.cite}
          </cite>
        </div>
      );

    case "stats":
      return (
        <div className="mb-4">
          <div className="mb-3 grid gap-3 sm:grid-cols-3">
            {block.items.map((s, i) => (
              <div key={i} className="rounded-[28px] bg-lilac p-7 text-center">
                <span className="block text-[40px] font-black leading-none tracking-[-0.02em] text-purple">
                  {s.n}
                </span>
                <span className="mt-2 block text-[15px] leading-snug text-body">
                  {s.d}
                </span>
              </div>
            ))}
          </div>
          {block.source && (
            <p className="text-xs text-muted">{block.source}</p>
          )}
        </div>
      );

    case "numbered":
      return (
        <div className="mb-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {block.items.map((item, i) => (
            <div key={i} className={`${cardClass} p-5 text-center`}>
              <div className="mx-auto mb-3 flex h-9 w-9 items-center justify-center rounded-full bg-pink font-black text-white">
                {i + 1}
              </div>
              <h3 className={tileTitleClass}>{item.title}</h3>
              <p className={tileBodyClass}>{item.body}</p>
            </div>
          ))}
        </div>
      );

    case "hearRespond":
      return (
        <div className="mb-4 grid gap-3 sm:grid-cols-2">
          {block.pairs.map((pair, i) => (
            <div key={i} className="contents">
              <div
                className={`${cardClass} px-5 py-4 font-bold italic leading-relaxed text-ink`}
              >
                “{pair.hear}”
              </div>
              <div className={`${purpleCardClass} px-5 py-4 leading-relaxed`}>
                “{pair.respond}”
                <em className="mt-2 block text-xs not-italic leading-snug text-white/80">
                  {pair.why}
                </em>
              </div>
            </div>
          ))}
        </div>
      );

    case "areas":
      return <AreaServices areas={block.areas} />;

    case "details":
      return (
        <details
          className={`group mb-4 ${cardClass} transition open:border-lilac-300 [&_summary::-webkit-details-marker]:hidden [&_summary]:list-none`}
        >
          <summary className="flex cursor-pointer items-center justify-between gap-4 px-6 py-5 text-[17px] font-extrabold text-ink">
            {block.summary}
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-lilac text-purple"><ChevronDownIcon className="h-4 w-4 transition group-open:rotate-180" /></span>
          </summary>
          <div className="border-t-2 border-line px-6 pb-6 pt-4">
            {block.paragraphs.map((p, i) => (
              <p key={i} className="mt-3 leading-relaxed text-body first:mt-0">
                {renderInline(p)}
              </p>
            ))}
          </div>
        </details>
      );
  }
}
