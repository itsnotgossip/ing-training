import type { MetadataRoute } from "next";
import { getPosts, getTeam } from "@/lib/content";
import { site } from "@/lib/site";

// sitemap.xml: every page search engines should know about. The sticker
// pages (/help/) are left out because they are hidden from search.
const supportGuides = ["im-worried-about-myself", "worried-about-someone", "salon-professionals"];

export default function sitemap(): MetadataRoute.Sitemap {
  const url = (path: string) => `${site.url}${path}`;
  const posts = getPosts();
  const latestPost = posts[0]?.date;

  const pages: MetadataRoute.Sitemap = [
    { url: url("/"), changeFrequency: "weekly", priority: 1 },
    { url: url("/get-support/"), changeFrequency: "monthly", priority: 0.9 },
    ...supportGuides.map((slug) => ({ url: url(`/get-support/${slug}/`), changeFrequency: "monthly" as const, priority: 0.9 })),
    { url: url("/training/"), changeFrequency: "monthly", priority: 0.9 },
    { url: url("/about/"), changeFrequency: "monthly", priority: 0.7 },
    { url: url("/get-involved/"), changeFrequency: "monthly", priority: 0.7 },
    { url: url("/wall-of-solidarity/"), changeFrequency: "weekly", priority: 0.7 },
    { url: url("/blog/"), changeFrequency: "weekly", priority: 0.7, ...(latestPost ? { lastModified: latestPost } : {}) },
    { url: url("/contact/"), changeFrequency: "yearly", priority: 0.5 },
    { url: url("/privacy-policy/"), changeFrequency: "yearly", priority: 0.3 },
  ];

  return [
    ...pages,
    ...posts.map((p) => ({ url: url(`/${p.slug}/`), lastModified: p.date, changeFrequency: "yearly" as const, priority: 0.6 })),
    ...getTeam().map((m) => ({ url: url(`/team/${m.slug}/`), changeFrequency: "yearly" as const, priority: 0.4 })),
  ];
}
