import { HeartPill } from "@/components/Brand";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { HeroBand, SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { SafeSalonForm } from "@/components/SafeSalonForm";

export const metadata = {
  title: "Join the Safe Salon Initiative · It's Not Gossip Training",
};

// The Safe Salon Initiative form, offered after the certificate. Answers are
// saved to the safe_salon_requests table and listed in the admin area.
export default async function SafeSalonPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login?next=/safe-salon");

  const { data: profile } = await supabase
    .from("profiles")
    .select("full_name, salon_name, is_admin")
    .eq("id", user.id)
    .single();

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader
        user={{
          isAdmin: profile?.is_admin,
          name: profile?.full_name || undefined,
          email: user.email,
        }}
      />

      <main className="flex flex-1 flex-col">
        {/* One lilac section: the introduction on the left and the form on
            the right (stacked on phones). */}
        <HeroBand className="flex-1">
          <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-14">
            <div>
              <HeartPill>What next?</HeartPill>
              <h1 className="mb-5 text-[clamp(36px,4.2vw,56px)] font-black leading-[1.06] tracking-[-0.025em] text-balance text-ink">
                Join the Safe Salon Initiative
              </h1>
              <p className="text-[19px] leading-[1.5] text-body">
                Thank you for completing our training. If you'd like to take
                the next step, choose any of the options. Each one is separate.
              </p>
            </div>
            <section className="rounded-[28px] bg-white p-7 shadow-[0_30px_70px_rgba(69,51,87,.16)] sm:p-9">
              <SafeSalonForm
                initialEmail={user.email ?? ""}
                initialSalonName={profile?.salon_name ?? ""}
              />
            </section>
          </div>
        </HeroBand>
      </main>

      <SiteFooter />
    </div>
  );
}
