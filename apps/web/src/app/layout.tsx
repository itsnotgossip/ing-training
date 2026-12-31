import type { Metadata } from "next";
import { Nunito } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { HelplineBar } from "@/components/HelplineBar";
import { QuickExit } from "@/components/QuickExit";
import { ScrollToTop } from "@/components/ScrollToTop";
import { site } from "@/lib/site";
import { allowIndexing, jsonLdScript, openGraph, organisationJsonLd, websiteJsonLd } from "@/lib/meta";
import "./globals.css";

const nunito = Nunito({ subsets: ["latin"], variable: "--font-nunito", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "It's Not Gossip | Turning conversations into lifelines", template: "%s | It's Not Gossip" },
  description: site.description,
  openGraph: openGraph(),
  twitter: { card: "summary_large_image" },
  robots: allowIndexing ? undefined : { index: false, follow: false },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-GB" className={nunito.variable}>
      <body className="min-h-screen bg-white font-sans font-medium text-body">
        <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(organisationJsonLd)} />
        <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(websiteJsonLd)} />
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-full focus:bg-white focus:px-5 focus:py-3 focus:font-extrabold">Skip to content</a>
        <HelplineBar />
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <QuickExit />
        <ScrollToTop />
      </body>
    </html>
  );
}
