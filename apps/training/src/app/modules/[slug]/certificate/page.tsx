import { BannerGlows } from "@/components/Brand";
import Image from "next/image";
import { notFound, redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { getModule } from "@/lib/modules";
import { HelplineBar } from "@/components/HelplineBar";
import { LogoLockup } from "@/components/LogoLockup";
import { QuickExit } from "@/components/QuickExit";
import { SiteFooter } from "@/components/SiteFooter";
import { DownloadCertificateButton } from "@/components/DownloadCertificateButton";
import { SafeSalonInvite } from "@/components/SafeSalonInvite";

export default async function CertificatePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const mod = getModule(slug);
  if (!mod) notFound();

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const [{ data: profile }, { data: progress }] = await Promise.all([
    supabase
      .from("profiles")
      .select("full_name, salon_name")
      .eq("id", user.id)
      .single(),
    supabase
      .from("module_progress")
      .select("completed_at")
      .eq("user_id", user.id)
      .eq("module_slug", slug)
      .maybeSingle(),
  ]);

  if (!progress?.completed_at) redirect(`/modules/${slug}`);

  const completedDate = new Date(progress.completed_at).toLocaleDateString(
    "en-GB",
    {
      day: "numeric",
      month: "long",
      year: "numeric",
    },
  );

  return (
    // Same stripped-back treatment as the sign-in pages: no site header, just
    // the helpline bar above a full-height gradient holding the certificate.
    <div className="flex min-h-screen flex-col">
      <HelplineBar />

      <main className="relative isolate flex flex-1 flex-col overflow-hidden bg-lilac print:bg-white">
        <BannerGlows />
        <div className="mx-auto flex w-full max-w-2xl flex-1 flex-col justify-center px-4 py-12">
          <LogoLockup
            href="/dashboard"
            size="lg"
            className="mb-8 justify-center print:hidden"
          />
          <div
            id="certificate"
            className="rounded-lg border-[6px] border-double border-purple bg-white px-9 py-11 text-center shadow-[0_30px_70px_rgba(69,51,87,.16)]"
          >
            <Image
              src="/logo.png"
              alt="It's Not Gossip"
              width={72}
              height={61}
              className="mx-auto mb-4"
            />
            <p className="mb-4 text-xs font-extrabold uppercase tracking-widest text-purple">
              it's not gossip
            </p>
            <h1 className="mb-1 text-2xl font-black text-ink">
              Certificate of Completion
            </h1>
            <p>This certifies that</p>
            <p className="mx-auto my-4 inline-block border-b-2 border-lilac-300 px-6 pb-1.5 text-3xl font-extrabold text-pink">
              {profile?.full_name || "Certificate holder"}
            </p>
            {profile?.salon_name && (
              <p className="text-sm text-muted">of {profile.salon_name}</p>
            )}
            <p className="mb-4 mt-4 text-lg font-bold text-purple-dark">
              {mod.title}
            </p>
            <p className="text-sm text-muted">
              Completed on {completedDate}
            </p>
            <p className="mt-5 text-xs text-muted">
              itsnotgossip.org · Registered Charity No. 1214504
            </p>
          </div>

          <div className="mt-6 flex justify-center print:hidden">
            <DownloadCertificateButton
              href={`/modules/${slug}/certificate/download`}
            />
          </div>
          <SafeSalonInvite className="mt-10 print:hidden" />
        </div>

        <SiteFooter />
      </main>

      <QuickExit />
    </div>
  );
}
