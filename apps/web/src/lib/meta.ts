import type { Metadata } from "next";
import { getHelpPage, type Page } from "./content";
import { site } from "./site";

// Search engines are kept out unless ALLOW_INDEXING=true is set in Vercel
// (it is, now that the site has replaced WordPress). Read at build time.
export const allowIndexing = process.env.ALLOW_INDEXING === "true";

const plain = (html: string) => html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();

// Social sharing details. A page that sets its own openGraph replaces the
// site-wide one rather than adding to it, so every page builds on these.
const ogDefaults = {
  siteName: site.name,
  locale: "en_GB",
  type: "website" as const,
  // Branded image from src/app/og.png/route.tsx.
  images: [{ url: "/og.png", width: 1200, height: 630, alt: "It's Not Gossip: your chair could be someone's lifeline." }],
};
type OpenGraph = NonNullable<Metadata["openGraph"]>;
export function openGraph(extra: OpenGraph = {}): OpenGraph {
  return { ...ogDefaults, ...extra } as OpenGraph;
}

// Title, description, canonical address and sharing details for a page.
export function seo(path: string, title: string | undefined, description: string | undefined, extra: OpenGraph = {}): Metadata {
  return {
    ...(title ? { title } : {}),
    description,
    alternates: { canonical: path },
    openGraph: openGraph({ ...(title ? { title } : {}), description, url: path, ...extra }),
  };
}

export function pageMetadata(page: Page, path: string): Metadata {
  const description = page.description || plain(page.introHtml).slice(0, 160) || undefined;
  return seo(path, page.title, description, page.image ? { images: [page.image] } : {});
}

// The salon sticker pages (/help/ and /help/<area>/): kept out of search
// engines, with a neutral name in the browser tab and history in case
// someone checks the phone.
export function helpMetadata(path: string): Metadata {
  const { tabTitle } = getHelpPage();
  const description = "Support and information.";
  return {
    title: { absolute: tabTitle },
    description,
    alternates: { canonical: path },
    robots: { index: false, follow: false },
    openGraph: openGraph({ title: tabTitle, description, url: path }),
  };
}

// Structured data (schema.org) describing the charity, for search results.
export const organisationJsonLd = {
  "@context": "https://schema.org",
  "@type": "NGO",
  "@id": `${site.url}/#organisation`,
  name: site.name,
  url: `${site.url}/`,
  logo: `${site.url}/images/logo.png`,
  description: site.description,
  email: site.email,
  telephone: site.phone,
  areaServed: "Cheshire and Merseyside",
  sameAs: Object.values(site.social),
  identifier: {
    "@type": "PropertyValue",
    propertyID: "Registered Charity Number (England and Wales)",
    value: site.charityNumber,
  },
};

export const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${site.url}/#website`,
  name: site.name,
  url: `${site.url}/`,
  inLanguage: "en-GB",
  publisher: { "@id": `${site.url}/#organisation` },
};

// Escapes "<" so the JSON can't close the script tag it sits in.
export const jsonLdScript = (data: object) => ({ __html: JSON.stringify(data).replace(/</g, "\\u003c") });
