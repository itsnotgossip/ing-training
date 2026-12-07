import type { Metadata } from "next";
import type { Page } from "./content";

const plain = (html: string) => html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();

export function pageMetadata(page: Page, path: string): Metadata {
  const description = page.description || plain(page.introHtml).slice(0, 160) || undefined;
  return { title: page.title, description, alternates: { canonical: path }, openGraph: { title: page.title, description, url: path } };
}
