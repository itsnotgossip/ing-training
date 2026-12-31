import { HeartPill } from "@/components/Brand";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { HeroBand, SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { CsvButton } from "@/components/CsvButton";
import { TestAccountToggle } from "@/components/TestAccountToggle";
import { getModule, MODULES } from "@/lib/modules";

type SurveyAnswers = Record<string, number>;

function avg(nums: number[]): string {
  if (!nums.length) return "–";
  return (nums.reduce((a, b) => a + b, 0) / nums.length).toFixed(1);
}

export default async function AdminPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const { data: me } = await supabase
    .from("profiles")
    .select("full_name, is_admin")
    .eq("id", user.id)
    .single();
  if (!me?.is_admin) redirect("/dashboard");

  const [
    { data: profiles },
    { data: progress },
    { data: surveys },
    { data: requests },
  ] = await Promise.all([
      supabase
        .from("profiles")
        .select("id, full_name, salon_name, created_at, is_test")
        .order("created_at", { ascending: false }),
      supabase
        .from("module_progress")
        .select("user_id, module_slug, current_step, completed_at"),
      supabase
        .from("survey_responses")
        .select("user_id, module_slug, phase, answers"),
      // Safe Salon Initiative requests. Empty until the table is created
      // (supabase/safe-salon.sql).
      supabase
        .from("safe_salon_requests")
        .select("*")
        .order("created_at", { ascending: false }),
    ]);

  // Test accounts stay active but are left out of every figure.
  const testIds = new Set(
    (profiles ?? []).filter((p) => p.is_test).map((p) => p.id),
  );
  const realProgress = (progress ?? []).filter((p) => !testIds.has(p.user_id));
  const realSurveys = (surveys ?? []).filter((s) => !testIds.has(s.user_id));
  const testCount = testIds.size;

  const progressByUser = new Map<
    string,
    { module_slug: string; current_step: number; completed_at: string | null }[]
  >();
  for (const p of progress ?? []) {
    const list = progressByUser.get(p.user_id) ?? [];
    list.push(p);
    progressByUser.set(p.user_id, list);
  }

  const surveyByUserModule = new Map<string, SurveyAnswers>();
  for (const s of surveys ?? []) {
    surveyByUserModule.set(
      `${s.user_id}|${s.module_slug}|${s.phase}`,
      s.answers as SurveyAnswers,
    );
  }

  function surveyTotal(a?: SurveyAnswers): number | null {
    if (!a) return null;
    const vals = Object.values(a);
    if (!vals.length) return null;
    return vals.reduce((x, y) => x + y, 0);
  }

  // Impact stats per module
  const impact = MODULES.map((mod) => {
    const pre: number[] = [];
    const post: number[] = [];
    for (const s of realSurveys) {
      if (s.module_slug !== mod.slug) continue;
      const total = surveyTotal(s.answers as SurveyAnswers);
      if (total === null) continue;
      if (s.phase === "pre") pre.push(total);
      else post.push(total);
    }
    const completions = realProgress.filter(
      (p) => p.module_slug === mod.slug && p.completed_at,
    ).length;
    const started = realProgress.filter(
      (p) => p.module_slug === mod.slug,
    ).length;
    return { mod, pre, post, completions, started };
  });

  const maxScore = (slug: string) =>
    (getModule(slug)?.surveyQuestions.length ?? 0) * 10;

  // Flat rows for the table and CSV
  const rows = (profiles ?? []).flatMap((p) => {
    const userProgress = progressByUser.get(p.id) ?? [];
    if (!userProgress.length) {
      return [
        {
          id: p.id,
          isTest: Boolean(p.is_test),
          name: p.full_name,
          salon: p.salon_name,
          registered: p.created_at,
          module: "",
          status: "Registered only",
          completedAt: null as string | null,
          pre: null as number | null,
          post: null as number | null,
        },
      ];
    }
    return userProgress.map((up) => ({
      id: p.id,
      isTest: Boolean(p.is_test),
      name: p.full_name,
      salon: p.salon_name,
      registered: p.created_at,
      module: getModule(up.module_slug)?.title ?? up.module_slug,
      status: up.completed_at ? "Completed" : "In progress",
      completedAt: up.completed_at,
      pre: surveyTotal(surveyByUserModule.get(`${p.id}|${up.module_slug}|pre`)),
      post: surveyTotal(
        surveyByUserModule.get(`${p.id}|${up.module_slug}|post`),
      ),
    }));
  });

  const fmtDate = (d: string | null) =>
    d ? new Date(d).toLocaleDateString("en-GB") : "";

  const csvRows: (string | number | null)[][] = [
    [
      "Name",
      "Salon",
      "Registered",
      "Module",
      "Status",
      "Completed on",
      "Pre-training score",
      "Post-training score",
      "Test account",
    ],
    ...rows.map((r) => [
      r.name,
      r.salon,
      fmtDate(r.registered),
      r.module,
      r.status,
      fmtDate(r.completedAt),
      r.pre,
      r.post,
      r.isTest ? "Yes" : "",
    ]),
  ];

  // Safe Salon requests, with the person's name and salon from their profile.
  const profileById = new Map((profiles ?? []).map((p) => [p.id, p]));
  const safeSalon = (requests ?? []).map((r) => ({
    ...r,
    name: profileById.get(r.user_id)?.full_name ?? "",
    salon: profileById.get(r.user_id)?.salon_name ?? "",
  }));
  const yes = (b: boolean) => (b ? "Yes" : "");
  const safeSalonCsv: (string | number | null)[][] = [
    [
      "Date",
      "Name",
      "Salon",
      "Email",
      "Sticker pack",
      "Postal address",
      "Wall of Solidarity",
      "Name to show",
      "Town",
      "Website or social link",
      "Quote",
      "Social media round-up",
      "Instagram or Facebook",
    ],
    ...safeSalon.map((r) => [
      fmtDate(r.created_at),
      r.name,
      r.salon,
      r.email,
      yes(r.sticker_pack),
      r.postal_address,
      yes(r.wall),
      r.wall_name,
      r.wall_town,
      r.wall_link,
      r.wall_quote,
      yes(r.social),
      r.social_handle,
    ]),
  ];

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader
        user={{
          isAdmin: true,
          name: me?.full_name || undefined,
          email: user.email,
        }}
      />

      <main className="flex-1">
        <HeroBand className="!pb-36">
          <div className="max-w-2xl">
            <HeartPill>Admin</HeartPill>
            <h1 className="mb-5 text-[clamp(36px,4.2vw,56px)] font-black leading-[1.06] tracking-[-0.025em] text-balance text-ink">
              Training report
            </h1>
            <p className="max-w-[620px] text-[19px] leading-[1.5] text-body">
              Everyone who has registered, their progress, and the impact of the
              training.
            </p>
          </div>
        </HeroBand>

        <div className="site-container pb-12">
          {/* Impact summary: full width, pulled up over the bottom of the
              banner */}
          <div className="relative z-10 -mt-24 mb-12 grid gap-4">
            {impact.map(({ mod, pre, post, completions, started }) => (
              <div
                key={mod.slug}
                className="grid items-center gap-6 rounded-[28px] bg-white p-7 shadow-[0_30px_70px_rgba(69,51,87,.16)] sm:p-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]"
              >
                <div>
                  <p className="mb-2 text-sm font-extrabold uppercase tracking-[.08em] text-pink">
                    Module
                  </p>
                  <h2 className="text-[22px] font-black leading-snug text-ink">
                    {mod.title}
                  </h2>
                </div>
                <div className="grid grid-cols-2 gap-3 text-center sm:grid-cols-4">
                  {[
                    { n: started, label: "Started", tile: "bg-lilac", num: "text-purple" },
                    { n: completions, label: "Completed", tile: "bg-lilac", num: "text-purple" },
                    { n: avg(pre), label: `Avg before (of ${maxScore(mod.slug)})`, tile: "bg-lilac", num: "text-purple" },
                    { n: avg(post), label: `Avg after (of ${maxScore(mod.slug)})`, tile: "bg-blush", num: "text-pink" },
                  ].map((t) => (
                    <div key={t.label} className={`rounded-[20px] px-3 py-5 ${t.tile}`}>
                      <p className={`text-[34px] font-black leading-none tracking-[-0.02em] ${t.num}`}>
                        {t.n}
                      </p>
                      <p className="mt-2 text-sm font-bold text-muted">
                        {t.label}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* User table */}
          <div className="mb-4 flex items-center justify-between gap-3">
            <h2 className="text-[28px] font-black tracking-[-0.01em] text-ink">
              Users ({(profiles?.length ?? 0) - testCount}
              {testCount > 0 && `, plus ${testCount} test`})
            </h2>
            <CsvButton rows={csvRows} filename="ing-training-report.csv" />
          </div>
          <div className="overflow-x-auto rounded-[24px] border-2 border-line bg-white shadow-[0_18px_44px_rgba(69,51,87,.08)]">
            <table className="w-full min-w-[840px] text-left text-sm">
              <thead>
                <tr className="bg-lilac text-xs font-extrabold uppercase tracking-[.08em] text-purple-dark">
                  <th className="whitespace-nowrap px-4 py-3.5">Name</th>
                  <th className="whitespace-nowrap px-4 py-3.5">Salon</th>
                  <th className="whitespace-nowrap px-4 py-3.5">Module</th>
                  <th className="whitespace-nowrap px-4 py-3.5">Status</th>
                  <th className="whitespace-nowrap px-4 py-3.5">Completed</th>
                  <th className="whitespace-nowrap px-4 py-3.5">Before</th>
                  <th className="whitespace-nowrap px-4 py-3.5">After</th>
                  <th className="whitespace-nowrap px-4 py-3.5" title="Test accounts are left out of the figures">Test account</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r, i) => (
                  <tr key={i} className={`border-b border-line last:border-0 ${r.isTest ? "bg-lilac/40 text-muted" : ""}`}>
                    <td className="whitespace-nowrap px-4 py-3 font-bold text-ink">
                      {r.name}
                    </td>
                    <td className="px-4 py-3">{r.salon}</td>
                    <td className="px-4 py-3">
                      {/* Module titles are long: cut them short, with the
                          full title shown on hover. */}
                      <div className="max-w-[220px] truncate" title={r.module}>
                        {r.module}
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      {r.status === "Completed" ? (
                        <span className="inline-flex whitespace-nowrap rounded-full bg-ok-bg px-2.5 py-1 text-xs font-extrabold text-ok">
                          Completed
                        </span>
                      ) : r.status === "In progress" ? (
                        <span className="inline-flex whitespace-nowrap rounded-full bg-blush px-2.5 py-1 text-xs font-extrabold text-pink">
                          In progress
                        </span>
                      ) : (
                        <span className="inline-flex whitespace-nowrap rounded-full bg-lilac-200 px-2.5 py-1 text-xs font-extrabold text-purple">
                          Registered
                        </span>
                      )}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3">{fmtDate(r.completedAt)}</td>
                    <td className="px-4 py-3">{r.pre ?? ""}</td>
                    <td className="px-4 py-3">{r.post ?? ""}</td>
                    <td className="px-4 py-3">
                      <TestAccountToggle userId={r.id} isTest={r.isTest} />
                    </td>
                  </tr>
                ))}
                {!rows.length && (
                  <tr>
                    <td
                      colSpan={8}
                      className="px-4 py-8 text-center text-muted"
                    >
                      No users yet.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Safe Salon Initiative requests */}
          <div className="mb-4 mt-14 flex items-center justify-between gap-3">
            <h2 className="text-[28px] font-black tracking-[-0.01em] text-ink">
              Safe Salon requests ({safeSalon.length})
            </h2>
            <CsvButton rows={safeSalonCsv} filename="safe-salon-requests.csv" />
          </div>
          <div className="grid gap-3">
            {safeSalon.map((r) => (
              <div
                key={r.id}
                className="rounded-[24px] border-2 border-line bg-white p-6 shadow-[0_18px_44px_rgba(69,51,87,.08)]"
              >
                <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
                  <p className="text-lg font-black text-ink">
                    {r.name || "Unknown"}
                    {r.salon && (
                      <span className="font-bold text-muted"> · {r.salon}</span>
                    )}
                  </p>
                  <p className="text-sm text-muted">
                    {fmtDate(r.created_at)} · {r.email}
                  </p>
                </div>
                <ul className="grid gap-2 text-sm">
                  {r.sticker_pack && (
                    <li>
                      <strong className="text-ink">Sticker pack:</strong>{" "}
                      <span className="whitespace-pre-line">{r.postal_address}</span>
                    </li>
                  )}
                  {r.wall && (
                    <li>
                      <strong className="text-ink">Wall of Solidarity:</strong>{" "}
                      {[r.wall_name, r.wall_town, r.wall_link].filter(Boolean).join(" · ")}
                      {r.wall_quote && <em className="block text-muted">“{r.wall_quote}”</em>}
                    </li>
                  )}
                  {r.social && (
                    <li>
                      <strong className="text-ink">Social media round-up:</strong>{" "}
                      Yes{r.social_handle && `, tag ${r.social_handle}`}
                    </li>
                  )}
                </ul>
              </div>
            ))}
            {!safeSalon.length && (
              <p className="rounded-[24px] border-2 border-line bg-white px-4 py-8 text-center text-muted">
                No requests yet.
              </p>
            )}
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
