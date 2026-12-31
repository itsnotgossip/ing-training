import type { MetadataRoute } from "next";
import { allowIndexing } from "@/lib/meta";
import { site } from "@/lib/site";

// robots.txt. The sticker pages (/help/) stay crawlable on purpose: they
// carry a noindex tag, which search engines can only see if they may visit.
export default function robots(): MetadataRoute.Robots {
  if (!allowIndexing) return { rules: { userAgent: "*", disallow: "/" } };
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${site.url}/sitemap.xml`,
    host: site.url,
  };
}
