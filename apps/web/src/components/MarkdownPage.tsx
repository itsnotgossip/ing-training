import type { ReactNode } from "react";
import type { Page } from "@/lib/content";
import { ContentWithSidebar, PageBanner } from "./Sections";

// A standard page: banner, Markdown body with the help sidebar, donate band.
export function MarkdownPage({ page, after }: { page: Page; after?: ReactNode }) {
  return (
    <>
      <PageBanner eyebrow={page.eyebrow} title={page.title} introHtml={page.introHtml} image={page.image} imagePosition={page.imagePosition} />
      <ContentWithSidebar html={page.html} />
      {after}
    </>
  );
}
