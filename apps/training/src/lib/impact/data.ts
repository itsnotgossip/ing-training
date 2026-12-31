import { createClient } from "@/lib/supabase/server";
import { MODULES } from "@/lib/modules";

// ---------------------------------------------------------------------------
// DEMO MODE
//
// The training has not launched yet, so there is nothing real to report. While
// this is true the page shows invented figures and says so, loudly, at the top.
//
// To go live: set this to false. Everything below already reads the real
// tables, so no other change is needed. Worth checking the page once with real
// data before linking it from the navigation, since the queries below have
// only ever run against an empty database.
// ---------------------------------------------------------------------------
export const DEMO_MODE = false;

export type Uplift = {
  id: string;
  /** Short label for the chart axis. */
  label: string;
  /** The question as the learner saw it. */
  question: string;
  /** Mean score out of 10 before the training. */
  before: number;
  /** Mean score out of 10 after the training. */
  after: number;
};

export type MonthPoint = { month: string; signups: number };

export type ImpactStats = {
  /** People who have created an account. */
  registered: number;
  /** People who have opened a module. */
  started: number;
  /** People who have finished a module and earned a certificate. */
  completed: number;
  /** Distinct salons and businesses named on those accounts. */
  salons: number;
  /** Median minutes from opening a module to finishing it. */
  medianMinutes: number | null;
  /** New sign-ups per calendar month, oldest first. */
  signupsByMonth: MonthPoint[];
  /** Mean before and after score for each self-assessment question. */
  uplift: Uplift[];
  /** How many people answered both the before and after questions. */
  upliftSample: number;
};

// ---------------------------------------------------------------------------
// Demo figures. Invented, but shaped like a real first year: slow at first,
// climbing as word spreads between salons, with a completion rate and an
// uplift in the range these programmes usually report.
// ---------------------------------------------------------------------------
const DEMO: ImpactStats = {
  registered: 451,
  started: 398,
  completed: 312,
  salons: 184,
  medianMinutes: 23,
  signupsByMonth: [
    { month: "2026-03", signups: 12 },
    { month: "2026-04", signups: 28 },
    { month: "2026-05", signups: 41 },
    { month: "2026-06", signups: 66 },
    { month: "2026-07", signups: 83 },
    { month: "2026-08", signups: 97 },
    { month: "2026-09", signups: 124 },
  ],
  uplift: [
    {
      id: "knowledge",
      label: "Knowledge of domestic abuse",
      question: "How would you rate your knowledge of domestic abuse?",
      before: 4.2,
      after: 8.1,
    },
    {
      id: "spotting",
      label: "Confidence spotting the signs",
      question:
        "How confident are you that you would spot the signs of domestic abuse?",
      before: 3.8,
      after: 8.4,
    },
    {
      id: "responding",
      label: "Confidence responding",
      question:
        "How confident would you feel responding if a client opened up to you?",
      before: 3.1,
      after: 8.0,
    },
  ],
  upliftSample: 287,
};



/** Every month between the first sign-up and now, so quiet months show as zero. */
function monthsBetween(first: Date, last: Date): string[] {
  const out: string[] = [];
  const cursor = new Date(first.getFullYear(), first.getMonth(), 1);
  const end = new Date(last.getFullYear(), last.getMonth(), 1);
  while (cursor <= end) {
    out.push(
      `${cursor.getFullYear()}-${String(cursor.getMonth() + 1).padStart(2, "0")}`,
    );
    cursor.setMonth(cursor.getMonth() + 1);
  }
  return out;
}

/**
 * Real figures, from the live tables, worked out by the impact_figures
 * database function. It runs with the same result for every viewer (not only
 * admins), returns totals and averages only, never anything that identifies
 * a person, and leaves out test accounts.
 */
async function getRealStats(): Promise<ImpactStats> {
  const supabase = await createClient();
  const slugs = MODULES.map((m) => m.slug);

  // Worked out in the database (supabase/impact-figures.sql), so every viewer
  // sees the same totals. It returns totals and averages only, and leaves out
  // test accounts.
  const { data, error } = await supabase.rpc("impact_figures", {
    module_slugs: slugs,
  });
  if (error || !data) {
    throw new Error(
      `Couldn't load the impact figures: ${error?.message ?? "no data"}`,
    );
  }
  const f = data as {
    registered: number;
    started: number;
    completed: number;
    salons: number;
    median_minutes: number | null;
    signups: { month: string; signups: number }[];
    uplift: { id: string; before: number | null; after: number | null }[];
    uplift_sample: number;
  };

  // Sign-ups per month, with empty months filled in so the line has no gaps.
  const counts = new Map(f.signups.map((m) => [m.month, Number(m.signups)]));
  const first = f.signups[0]?.month;
  const signupsByMonth = first
    ? monthsBetween(new Date(`${first}-01T00:00:00`), new Date()).map(
        (month) => ({ month, signups: counts.get(month) ?? 0 }),
      )
    : [];

  const questions = MODULES[0]?.surveyQuestions ?? [];
  const uplift: Uplift[] = questions.map((q) => {
    const u = f.uplift.find((x) => x.id === q.id);
    return {
      id: q.id,
      label: q.label,
      question: q.label,
      before: Number(u?.before ?? 0),
      after: Number(u?.after ?? 0),
    };
  });

  return {
    registered: Number(f.registered),
    started: Number(f.started),
    completed: Number(f.completed),
    salons: Number(f.salons),
    medianMinutes:
      f.median_minutes === null ? null : Math.round(Number(f.median_minutes)),
    signupsByMonth,
    uplift,
    upliftSample: Number(f.uplift_sample),
  };
}

export async function getImpactStats(): Promise<ImpactStats> {
  if (DEMO_MODE) return DEMO;
  return getRealStats();
}
