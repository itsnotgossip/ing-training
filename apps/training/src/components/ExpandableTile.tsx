"use client";

import { useRef } from "react";
import { renderInline } from "@/components/Rich";
import { ChevronDownIcon, CrossIcon } from "@/components/icons";
import { purplePillBtnClass, cardClass } from "@/lib/ui";

// A tile whose extra detail opens in a modal rather than expanding in place,
// so the tiles around it keep their size. The whole tile is the trigger.
// Uses the native dialog element: Escape closes it and focus stays inside.
export function ExpandableTile({
  title,
  body,
  more,
}: {
  title?: string;
  body: string;
  more: string;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const heading = title ?? body;

  return (
    <>
      <button
        type="button"
        onClick={() => ref.current?.showModal()}
        className={`${cardClass} cursor-pointer p-5 text-left outline-none transition hover:-translate-y-1 hover:border-lilac-200 hover:shadow-[0_24px_54px_rgba(69,51,87,.14)] focus-visible:border-purple`}
      >
        {title && (
          <span className="mb-1.5 block text-lg font-black leading-snug text-ink">{title}</span>
        )}
        <span className="block text-[15px] leading-relaxed text-body">
          {renderInline(body)}
        </span>
        <span className="mt-3 inline-flex items-center gap-1 text-[15px] font-extrabold text-pink">
          Learn more
          <ChevronDownIcon className="h-3.5 w-3.5 -rotate-90" />
        </span>
      </button>

      <dialog
        ref={ref}
        // A click on the backdrop lands on the dialog itself, not its content.
        onClick={(e) => {
          if (e.target === ref.current) ref.current?.close();
        }}
        className="m-auto w-[calc(100%-2rem)] max-w-lg rounded-[28px] border-0 bg-white p-0 text-body shadow-[0_40px_90px_rgba(46,33,64,.4)] backdrop:bg-[rgba(46,33,64,.78)]"
      >
        <div className="p-6 sm:p-8">
          <div className="flex items-start justify-between gap-4">
            <h3 className="text-xl font-black leading-snug text-ink">
              {renderInline(heading)}
            </h3>
            <button
              type="button"
              onClick={() => ref.current?.close()}
              aria-label="Close"
              className="-mr-2 -mt-2 flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full text-muted transition hover:bg-lilac hover:text-purple"
            >
              <CrossIcon className="h-4 w-4" />
            </button>
          </div>
          {title && (
            <p className="mt-3 leading-relaxed">{renderInline(body)}</p>
          )}
          <p className="mt-4 border-t-2 border-line pt-4 leading-relaxed">
            {renderInline(more)}
          </p>
          <div className="mt-6">
            <button
              type="button"
              onClick={() => ref.current?.close()}
              className={purplePillBtnClass}
            >
              Close
            </button>
          </div>
        </div>
      </dialog>
    </>
  );
}
