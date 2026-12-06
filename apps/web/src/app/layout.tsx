import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "It's Not Gossip",
  description: "The new It's Not Gossip website, in development.",
  // Placeholder until the redesign is built: keep it out of search results.
  robots: { index: false, follow: false },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-GB">
      <body className="min-h-screen bg-white text-neutral-900 antialiased">
        {children}
      </body>
    </html>
  );
}
