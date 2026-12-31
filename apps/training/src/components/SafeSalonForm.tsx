"use client";

import { useState } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import { inputClass, labelClass, primaryBtnClass } from "@/lib/ui";

// One option: a tickbox card that shows its questions once ticked.
function Option({
  checked,
  onChange,
  title,
  description,
  children,
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
  title: string;
  description: string;
  children?: React.ReactNode;
}) {
  return (
    <div
      className={`rounded-[24px] border-2 p-5 transition-colors ${
        checked ? "border-purple bg-lilac" : "border-line bg-white"
      }`}
    >
      <label className="flex cursor-pointer items-start gap-3.5">
        <input
          type="checkbox"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
          className="mt-1 h-5 w-5 flex-none accent-purple"
        />
        <span>
          <span className="block text-lg font-black leading-snug text-ink">
            {title}
          </span>
          <span className="mt-0.5 block text-[15px] leading-relaxed text-body">
            {description}
          </span>
        </span>
      </label>
      {checked && children && <div className="mt-5 space-y-4">{children}</div>}
    </div>
  );
}

export function SafeSalonForm({
  initialEmail,
  initialSalonName,
}: {
  initialEmail: string;
  initialSalonName: string;
}) {
  const [email, setEmail] = useState(initialEmail);
  const [stickers, setStickers] = useState(false);
  const [address, setAddress] = useState("");
  const [wall, setWall] = useState(false);
  const [wallName, setWallName] = useState(initialSalonName);
  const [wallTown, setWallTown] = useState("");
  const [wallLink, setWallLink] = useState("");
  const [wallQuote, setWallQuote] = useState("");
  const [social, setSocial] = useState(false);
  const [handle, setHandle] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  const nothingChosen = !stickers && !wall && !social;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    if (nothingChosen) {
      setError("Please choose at least one option.");
      return;
    }
    setSaving(true);
    const supabase = createClient();
    const { error } = await supabase.from("safe_salon_requests").insert({
      email: email.trim(),
      sticker_pack: stickers,
      postal_address: stickers ? address.trim() : "",
      wall,
      wall_name: wall ? wallName.trim() : "",
      wall_town: wall ? wallTown.trim() : "",
      wall_link: wall ? wallLink.trim() : "",
      wall_quote: wall ? wallQuote.trim() : "",
      social,
      social_handle: social ? handle.trim() : "",
    });
    setSaving(false);
    if (error) {
      setError(
        "Sorry, something went wrong and your answers weren't sent. Please try again, or email info@itsnotgossip.org.",
      );
      return;
    }
    setDone(true);
    window.scrollTo({ top: 0 });
  }

  if (done) {
    return (
      <div className="text-center">
        <h2 className="mb-2 text-[26px] font-black text-ink">
          Thank you for joining!
        </h2>
        <p className="mx-auto mb-6 max-w-md text-body">
          We've received your answers and will be in touch at{" "}
          <strong>{email}</strong>.
          {wall && (
            <>
              {" "}
              Please email your logo to <strong>info@itsnotgossip.org</strong>{" "}
              so we can add it to the Wall of Solidarity.
            </>
          )}
        </p>
        <Link href="/dashboard" className="font-bold text-pink hover:underline">
          Back to your dashboard
        </Link>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <p className="mb-2 text-[15px] font-bold text-ink">
        Choose as many or as few as you like.
      </p>

      <Option
        checked={stickers}
        onChange={setStickers}
        title="Request a Safe Salon sticker pack"
        description="Stickers for your salon, so clients know it's a safe place to talk."
      >
        <div>
          <label htmlFor="address" className={labelClass}>
            Postal address
          </label>
          <textarea
            id="address"
            required
            rows={4}
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            className={inputClass}
            autoComplete="street-address"
          />
        </div>
      </Option>

      <Option
        checked={wall}
        onChange={setWall}
        title="Add my business to the Wall of Solidarity"
        description="Your salon's name and logo on our website, alongside others who've joined."
      >
        <div>
          <label htmlFor="wallName" className={labelClass}>
            Business name, as you'd like it shown
          </label>
          <input
            id="wallName"
            required
            value={wallName}
            onChange={(e) => setWallName(e.target.value)}
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="wallTown" className={labelClass}>
            Town
          </label>
          <input
            id="wallTown"
            value={wallTown}
            onChange={(e) => setWallTown(e.target.value)}
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="wallLink" className={labelClass}>
            Website or social media link (optional)
          </label>
          <input
            id="wallLink"
            value={wallLink}
            onChange={(e) => setWallLink(e.target.value)}
            className={inputClass}
            placeholder="e.g. instagram.com/yoursalon"
          />
        </div>
        <div>
          <label htmlFor="wallQuote" className={labelClass}>
            A few words on why you've joined (optional)
          </label>
          <textarea
            id="wallQuote"
            rows={3}
            value={wallQuote}
            onChange={(e) => setWallQuote(e.target.value)}
            className={inputClass}
          />
        </div>
        <p className="text-sm text-muted">
          After sending this, please email your logo to{" "}
          <strong>info@itsnotgossip.org</strong>.
        </p>
      </Option>

      <Option
        checked={social}
        onChange={setSocial}
        title="Feature my business on social media"
        description="We may mention your business by name in an occasional round-up post. You can ask us to stop at any time."
      >
        <div>
          <label htmlFor="handle" className={labelClass}>
            Instagram or Facebook name, so we can tag you (optional)
          </label>
          <input
            id="handle"
            value={handle}
            onChange={(e) => setHandle(e.target.value)}
            className={inputClass}
            placeholder="e.g. @yoursalon"
          />
        </div>
      </Option>

      <div className="pt-2">
        <label htmlFor="email" className={labelClass}>
          Email address for us to reply to
        </label>
        <input
          id="email"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className={inputClass}
          autoComplete="email"
        />
      </div>

      <p className="text-xs leading-relaxed text-muted">
        We'll only use your answers to do what you've asked. Read our{" "}
        <a
          href="https://www.itsnotgossip.org/privacy-policy/"
          target="_blank"
          rel="noopener noreferrer"
          className="font-bold text-purple underline hover:text-purple-dark"
        >
          privacy policy
        </a>
        .
      </p>

      {error && (
        <p className="rounded-2xl bg-warn-bg px-4 py-2.5 text-sm font-semibold text-warn">
          {error}
        </p>
      )}

      <button type="submit" disabled={saving} className={primaryBtnClass}>
        {saving ? "Sending…" : "Send"}
      </button>
    </form>
  );
}
