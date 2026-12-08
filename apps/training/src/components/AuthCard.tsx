import { BannerGlows } from "@/components/Brand";
import { HelplineBar } from "@/components/HelplineBar";
import { LogoLockup } from "@/components/LogoLockup";
import { QuickExit } from "@/components/QuickExit";
import { SiteFooter } from "@/components/SiteFooter";

// Layout for the sign-in, sign-up and password pages. Deliberately stripped
// back: no site header, just the sticky helpline bar above a full-height
// gradient that holds the card and the footer line.
export function AuthCard({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col">
      <HelplineBar />

      <main className="relative isolate flex flex-1 flex-col overflow-hidden bg-lilac print:bg-white">
        <BannerGlows />
        <div className="site-container flex flex-1 flex-col items-center justify-center py-12">
          <LogoLockup size="lg" className="mb-8" />
          <div className="w-full max-w-md rounded-[28px] bg-white p-8 shadow-[0_30px_70px_rgba(69,51,87,.16)] sm:p-10">
            <h1 className="mb-6 text-[30px] font-black leading-tight tracking-[-0.01em] text-ink">{title}</h1>
            {children}
          </div>
        </div>

        <SiteFooter />
      </main>

      <QuickExit />
    </div>
  );
}

export { inputClass, labelClass, primaryBtnClass } from "@/lib/ui";
