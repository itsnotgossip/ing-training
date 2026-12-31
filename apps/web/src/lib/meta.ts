import type { Metadata } from "next";
import { getHelpPage, type Page } from "./content";

const plain = (html: string) => html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();

export function pageMetadata(page: Page, path: string): Metadata {
  const description = page.description || plain(page.introHtml).slice(0, 160) || undefined;
  return { title: page.title, description, alternates: { canonical: path }, openGraph: { title: page.title, description, url: path } };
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
    openGraph: { title: tabTitle, description, url: path },
  };
}
