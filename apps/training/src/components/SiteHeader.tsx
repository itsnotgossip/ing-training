import { BannerGlows } from "@/components/Brand";
import Link from "next/link";
import { AccountMenu } from "@/components/AccountMenu";
import { HelplineBar } from "@/components/HelplineBar";
import { LogoLockup } from "@/components/LogoLockup";
import { QuickExit } from "@/components/QuickExit";

export type HeaderUser = {
  isAdmin?: boolean;
  /** Shown in the account box, so it is clear whose account this is. */
  name?: string;
  email?: string;
};

const linkCls = "no-underline text-body transition-colors hover:text-purple";

// The one header used across the site, built like the main website's: the
// helpline bar on top, then a white bar that stays at the top of the screen
// with the logo on the left and navigation on the right.
//
// Pass `user` on logged-in pages to swap the public navigation for the
// account navigation. The Quick exit button is rendered here too, so every
// page gets it.
export function SiteHeader({ user }: { user?: HeaderUser }) {
  return (
    <>
      <HelplineBar />
      <header className="sticky top-0 z-50 border-b border-line bg-white print:hidden">
        <div className="mx-auto flex max-w-[1200px] items-center gap-6 px-6 py-4">
          <LogoLockup href={user ? "/dashboard" : "/"} hideTextOnMobile />

          {user ? (
            <nav className="ml-auto flex items-center gap-5 text-base font-bold sm:gap-6">
              <Link href="/dashboard" className={linkCls}>
                <span className="sm:hidden">Modules</span>
                <span className="hidden sm:inline">My modules</span>
              </Link>
              {user.isAdmin && (
                <Link href="/admin" className={linkCls}>
                  Admin
                </Link>
              )}
              <AccountMenu signedIn name={user.name} email={user.email} />
            </nav>
          ) : (
            <nav className="ml-auto flex items-center gap-5 text-base font-bold sm:gap-6">
              <a href="https://www.itsnotgossip.org" className={linkCls}>
                Main website
              </a>
              <AccountMenu signedIn={false} />
            </nav>
          )}
        </div>
      </header>
      <QuickExit />
    </>
  );
}

// Full-width lilac band with soft glows of colour, used for page intros: the
// same as the banners on the main website.
export function HeroBand({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section
      className={`relative isolate overflow-hidden bg-lilac py-16 md:py-20 print:hidden ${className}`}
    >
      <BannerGlows />
      <div className="site-container">{children}</div>
    </section>
  );
}
