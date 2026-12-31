import { HeartPill } from "@/components/Brand";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import {
  ModuleCard,
  statusPillCls,
  type ModuleCardProps,
} from "@/components/ModuleCard";
import { HeroBand, SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { MODULES } from "@/lib/modules";
import { SafeSalonInvite } from "@/components/SafeSalonInvite";

export default async function DashboardPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const [
    { data: profile },
    { data: progressRows },
    { count: safeSalonCount },
  ] = await Promise.all([
    supabase
      .from("profiles")
      .select("full_name, salon_name, is_admin")
      .eq("id", user.id)
      .single(),
    supabase
      .from("module_progress")
      .select("module_slug, current_step, completed_at")
      .eq("user_id", user.id),
    // Whether they have already sent the Safe Salon form.
    supabase
      .from("safe_salon_requests")
      .select("id", { count: "exact", head: true })
      .eq("user_id", user.id),
  ]);

  const progressBySlug = new Map(
    (progressRows ?? []).map((r) => [r.module_slug, r]),
  );
  const firstName = profile?.full_name?.split(" ")[0];

  const cards: ModuleCardProps[] = MODULES.map((mod) => {
    const prog = progressBySlug.get(mod.slug);
    const completed = Boolean(prog?.completed_at);
    const started = Boolean(prog) && !completed;

    return {
      title: mod.title,
      description: mod.description,
      minutes: mod.minutes,
      percent: started
        ? Math.round(((prog!.current_step + 1) / mod.steps.length) * 100)
        : 0,
      status: completed ? "completed" : started ? "in-progress" : "not-started",
      href: `/modules/${mod.slug}`,
      certificateHref: `/modules/${mod.slug}/certificate`,
    };
  });

  const completedCount = cards.filter((c) => c.status === "completed").length;

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader
        user={{
          isAdmin: profile?.is_admin,
          name: profile?.full_name || undefined,
          email: user.email,
        }}
      />

      <main className="flex-1">
        <HeroBand>
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="max-w-2xl">
              <HeartPill>{profile?.salon_name || "Your training"}</HeartPill>
              <h1 className="mb-5 text-[clamp(36px,4.2vw,56px)] font-black leading-[1.06] tracking-[-0.025em] text-balance text-ink">
                Welcome{firstName ? `, ${firstName}` : ""}
              </h1>
              <p className="max-w-[620px] text-[19px] leading-[1.5] text-body">
                Complete a module to earn your certificate. Your progress saves
                automatically, so you can pause any time and pick up where you
                left off.
              </p>
            </div>
            <span
              className={`shrink-0 ${statusPillCls} bg-white text-pink`}
            >
              {completedCount} of {cards.length} modules complete
            </span>
          </div>
        </HeroBand>

        <section className="site-container py-12 sm:py-16">
          <h2 className="mb-7 text-[28px] font-black tracking-[-0.01em] text-ink">Your modules</h2>
          <div className="grid gap-6 lg:grid-cols-2">
            {cards.map((card) => (
              <ModuleCard key={card.title} {...card} />
            ))}
          </div>
          {/* Once they've finished the training, and until they've sent the
              form, invite them to join the Safe Salon Initiative. */}
          {completedCount > 0 && !safeSalonCount && (
            <SafeSalonInvite className="mt-10" />
          )}
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
