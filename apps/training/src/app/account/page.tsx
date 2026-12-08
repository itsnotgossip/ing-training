import { HeartPill } from "@/components/Brand";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { DetailsForm, PasswordForm } from "@/components/AccountForms";
import { HeroBand, SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

export const metadata = { title: "Settings · It's Not Gossip Training" };

function Card({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-[28px] border-2 border-line bg-white p-7 shadow-[0_18px_44px_rgba(69,51,87,.08)] sm:p-9">
      <h2 className="text-[22px] font-black text-ink">{title}</h2>
      <p className="mb-6 mt-1 text-sm text-muted">{description}</p>
      {children}
    </section>
  );
}

export default async function AccountPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login?next=/account");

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

      <main className="flex-1">
        <HeroBand>
          <div className="max-w-2xl">
            <HeartPill>Your account</HeartPill>
            <h1 className="mb-5 text-[clamp(36px,4.2vw,56px)] font-black leading-[1.06] tracking-[-0.025em] text-balance text-ink">
              Settings
            </h1>
            <p className="max-w-[620px] text-[19px] leading-[1.5] text-body">
              Update the name that appears on your certificates, your salon
              details, and your password.
            </p>
          </div>
        </HeroBand>

        <div className="site-container py-12 sm:py-16">
          <div className="mx-auto grid max-w-3xl gap-6">
            <Card
              title="Your details"
              description="Your name is printed on every certificate you download, including ones you have already earned."
            >
              <DetailsForm
                initialFullName={profile?.full_name ?? ""}
                initialSalonName={profile?.salon_name ?? ""}
              />
            </Card>

            <Card
              title="Email address"
              description="The address you log in with."
            >
              <p className="rounded-2xl bg-lilac px-4 py-3 font-bold text-ink">
                {user.email}
              </p>
              <p className="mt-3 text-sm text-muted">
                To change the address on your account, email{" "}
                <strong>info@itsnotgossip.org</strong> and we will update it for
                you.
              </p>
            </Card>

            <Card
              title="Password"
              description="Choose a new password. You stay logged in on this device."
            >
              <PasswordForm />
            </Card>
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
