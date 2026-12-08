import { PlusIcon } from "@/components/Brand";
import { purplePillBtnClass } from "@/lib/ui";

export type FaqItem = { question: string; answer: string };

// The FAQ section from the main website (FaqSection in apps/web
// Sections.tsx): the heading and a "Get in touch" button on the left, and the
// questions on the right as lilac panels whose plus turns into a cross when
// open. Built on <details>, so no JavaScript is needed.
export function Faq({ items }: { items: FaqItem[] }) {
  return (
    <section className="py-[120px]">
      <div className="site-container flex flex-wrap items-start gap-14">
        <div className="max-w-[540px] flex-[1_1_440px]">
          <h2 className="mb-[18px] text-[clamp(32px,3.4vw,44px)] font-black leading-[1.1] tracking-[-0.01em] text-ink">
            Questions about the training
          </h2>
          <p className="mb-7 text-lg leading-[1.55]">
            Can&apos;t find what you&apos;re looking for? We&apos;d love to hear
            from you.
          </p>
          <a
            href="https://www.itsnotgossip.org/contact/"
            className={purplePillBtnClass}
          >
            Get in touch
          </a>
        </div>
        <div className="flex min-w-0 flex-[999_1_560px] flex-col gap-3">
          {items.map((item, i) => (
            <details
              key={item.question}
              open={i === 0}
              className="group rounded-[20px] bg-lilac px-7"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-6 text-[19px] font-extrabold text-ink [&::-webkit-details-marker]:hidden">
                {item.question}
                <span className="flex h-9 w-9 flex-none items-center justify-center rounded-full bg-white text-purple transition-transform group-open:rotate-45">
                  <PlusIcon />
                </span>
              </summary>
              <p className="pb-6 text-[17px] leading-[1.55]">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
