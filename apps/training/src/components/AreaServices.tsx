"use client";

import { useState } from "react";
import { renderInline } from "@/components/Rich";
import { cardClass } from "@/lib/ui";

type Area = {
  name: string;
  services: { name: string; contact: string; body: string }[];
};

// Local support services in the training, with a button for each area so
// staff can read through the services near them.
export function AreaServices({ areas }: { areas: Area[] }) {
  const [current, setCurrent] = useState(0);
  const area = areas[current];
  return (
    <div className="mb-4">
      <div role="group" aria-label="Choose your area" className="mb-5 flex flex-wrap gap-2">
        {areas.map((a, i) => (
          <button
            key={a.name}
            type="button"
            aria-pressed={i === current}
            onClick={() => setCurrent(i)}
            className={`cursor-pointer rounded-full px-5 py-3 text-[15px] font-extrabold transition-colors ${
              i === current
                ? "bg-purple text-white shadow-[0_8px_20px_rgba(126,99,156,.3)]"
                : "bg-lilac text-purple-dark hover:bg-lilac-200"
            }`}
          >
            {a.name}
          </button>
        ))}
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        {area.services.map((s) => (
          <div key={s.name} className={`${cardClass} p-5`}>
            <h3 className="mb-1 text-lg font-black leading-snug text-ink">{s.name}</h3>
            <p className="mb-2 text-[15px] font-extrabold text-purple">{renderInline(s.contact)}</p>
            <p className="text-[15px] leading-relaxed text-body">{renderInline(s.body)}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
