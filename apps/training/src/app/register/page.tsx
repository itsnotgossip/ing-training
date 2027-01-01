"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import {
  AuthCard,
  inputClass,
  labelClass,
  primaryBtnClass,
} from "@/components/AuthCard";

export default function RegisterPage() {
  const router = useRouter();
  const [fullName, setFullName] = useState("");
  const [salonName, setSalonName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [checkEmail, setCheckEmail] = useState(false);
  // Spam protection, invisible to people. Bots tend to fill in every box,
  // including this hidden one: they are shown the "check your email" screen
  // as if it had worked, but no account is made. Bots also submit within a
  // second or two of loading the page; that gets a "try again" message.
  const [website, setWebsite] = useState("");
  const startedAt = useRef(Date.now());

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    if (website) {
      setCheckEmail(true);
      return;
    }
    // Too quick to be typed: ask again rather than turning them away, in case
    // it was a person whose browser filled the form in for them.
    if (Date.now() - startedAt.current < 3000) {
      startedAt.current = 0;
      setError("Sorry, something went wrong. Please press Create account again.");
      return;
    }
    setLoading(true);

    const supabase = createClient();
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { full_name: fullName.trim(), salon_name: salonName.trim() },
        emailRedirectTo: `${window.location.origin}/auth/confirm`,
      },
    });

    if (error) {
      setError(error.message);
      setLoading(false);
      return;
    }

    if (data.session) {
      router.push("/dashboard");
      router.refresh();
    } else {
      // Email confirmation is switched on in Supabase.
      setCheckEmail(true);
      setLoading(false);
    }
  }

  if (checkEmail) {
    return (
      <AuthCard title="Check your email">
        <p className="mb-4">
          We've sent a confirmation link to <strong>{email}</strong>. Click it
          to activate your account, then log in.
        </p>
        <Link
          href="/login"
          className="font-bold text-pink hover:underline"
        >
          Go to log in
        </Link>
      </AuthCard>
    );
  }

  return (
    <AuthCard title="Create your account">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
          <label htmlFor="hp-check">Leave this empty</label>
          <input
            id="hp-check"
            name="hp-check"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
          />
        </div>
        <div>
          <label htmlFor="fullName" className={labelClass}>
            Your full name
          </label>
          <input
            id="fullName"
            type="text"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className={inputClass}
            placeholder="e.g. Jane Smith"
            autoComplete="name"
          />
          <p className="mt-1 text-xs text-muted">
            This is the name that will appear on your certificates.
          </p>
        </div>
        <div>
          <label htmlFor="salonName" className={labelClass}>
            Salon or business name
          </label>
          <input
            id="salonName"
            type="text"
            required
            value={salonName}
            onChange={(e) => setSalonName(e.target.value)}
            className={inputClass}
            placeholder="e.g. The Beauty Room"
            autoComplete="organization"
          />
        </div>
        <div>
          <label htmlFor="email" className={labelClass}>
            Email address
          </label>
          <input
            id="email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={inputClass}
            placeholder="you@example.com"
            autoComplete="email"
          />
        </div>
        <div>
          <label htmlFor="password" className={labelClass}>
            Password
          </label>
          <input
            id="password"
            type="password"
            required
            minLength={8}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className={inputClass}
            placeholder="At least 8 characters"
            autoComplete="new-password"
          />
        </div>
        {error && (
          <p className="rounded-2xl bg-warn-bg px-4 py-2.5 text-sm font-semibold text-warn">
            {error}
          </p>
        )}
        <p className="text-xs leading-relaxed text-muted">
          We use your name, salon and email address to run your account and
          create your certificate. We won&apos;t send you marketing emails
          unless you ask us to. Read our{" "}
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
        <button type="submit" disabled={loading} className={primaryBtnClass}>
          {loading ? "Creating account…" : "Create account"}
        </button>
      </form>
      <p className="mt-5 text-center text-sm">
        Already have an account?{" "}
        <Link
          href="/login"
          className="font-bold text-pink hover:underline"
        >
          Log in
        </Link>
      </p>
    </AuthCard>
  );
}
