"use client";

import { useId, useRef, useState } from "react";
import type { HelpLocation } from "@/lib/content";
import { buttonBase, buttonStyles } from "./Button";
import { ChevronDown, MapPin } from "./Icons";
import { Modal } from "./Modal";

type AreaProps = { locations: HelpLocation[]; value: string; onChange: (id: string) => void };

// The "Choose an area" dropdown. locations come from content/pages/help.md.
export function AreaSelect({ locations, value, onChange, id }: AreaProps & { id: string }) {
  return (
    <div className="relative min-w-0 flex-1">
      <select
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="h-14 w-full cursor-pointer appearance-none rounded-2xl border-2 border-purple bg-white pl-5 pr-12 text-[17px] font-bold text-ink"
      >
        <option value="">Choose an area</option>
        {locations.map((l) => <option key={l.id} value={l.id}>{l.label ?? l.name}</option>)}
      </select>
      <ChevronDown size={18} className="pointer-events-none absolute right-5 top-1/2 -translate-y-1/2 text-purple" />
    </div>
  );
}

// A button that opens the dropdown in a pop-up, for use on any page.
// Choosing an area calls onChange and closes the pop-up.
export function AreaPickerButton({ locations, value, onChange, className = "" }: AreaProps & { className?: string }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  // In some browsers each arrow key press picks the next area straight away.
  // Someone using the keyboard needs to be able to move past the first one,
  // so for them the pop-up stays open until they press "Get help".
  const byKeyboard = useRef(false);
  const show = () => {
    byKeyboard.current = false;
    setOpen(true);
  };
  return (
    <>
      <button type="button" onClick={show} className={`${buttonBase} ${buttonStyles.lilac} cursor-pointer border-0 ${className}`}>
        <MapPin size={20} /> {value ? "Change area" : "Choose an area"}
      </button>
      {open && (
        <Modal title="Choose an area" onClose={() => setOpen(false)} width="max-w-[560px]">
          <div
            className="rounded-[32px] bg-white p-7 shadow-[0_40px_90px_rgba(0,0,0,.3)] md:p-10"
            onKeyDownCapture={(e) => { if (e.key !== "Tab") byKeyboard.current = true; }}
            onPointerDownCapture={() => { byKeyboard.current = false; }}
          >
            <label htmlFor={id} className="mb-6 block text-[clamp(26px,3vw,34px)] font-black leading-[1.1] tracking-[-0.01em] text-ink">Where do you need support?</label>
            <div className="flex flex-col gap-3">
              <AreaSelect
                id={id}
                locations={locations}
                value={value}
                onChange={(next) => {
                  onChange(next);
                  if (!byKeyboard.current) setOpen(false);
                }}
              />
              <button type="button" onClick={() => setOpen(false)} className={`${buttonBase} ${buttonStyles.pink} h-14 cursor-pointer justify-center border-0`}>Get help</button>
            </div>
          </div>
        </Modal>
      )}
    </>
  );
}
