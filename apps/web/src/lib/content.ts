import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { Marked } from "marked";

const root = path.join(process.cwd(), "content");

const marked = new Marked({
  renderer: {
    // Open links to other websites in a new tab.
    link({ href, title, tokens }) {
      const text = this.parser.parseInline(tokens);
      const external = /^https?:\/\//.test(href) && !href.startsWith("https://www.itsnotgossip.org");
      const t = title ? ` title="${title}"` : "";
      return external
        ? `<a href="${href}"${t} target="_blank" rel="noopener noreferrer">${text}</a>`
        : `<a href="${href}"${t}>${text}</a>`;
    },
    image({ href, text }) {
      return `<img src="${href}" alt="${text ?? ""}" loading="lazy" />`;
    },
  },
});

export const toHtml = (md: string) => marked.parse(md, { async: false }) as string;
export const toInlineHtml = (md: string) => marked.parseInline(md, { async: false }) as string;

const INTRO_MARK = "<!-- end intro -->";

export type Page = {
  slug: string;
  title: string;
  eyebrow?: string;
  description?: string;
  image?: string;
  introHtml: string;
  html: string;
};

export function getPage(slug: string): Page {
  const raw = fs.readFileSync(path.join(root, "pages", `${slug}.md`), "utf8");
  const { data, content } = matter(raw);
  const [intro, body] = content.includes(INTRO_MARK) ? content.split(INTRO_MARK) : ["", content];
  return {
    slug,
    title: data.title,
    eyebrow: data.eyebrow,
    description: data.description,
    image: data.image,
    introHtml: toHtml(intro.trim()),
    html: toHtml(body.trim()),
  };
}

export type Post = {
  slug: string;
  title: string;
  date: string;
  categories: string[];
  image?: string;
  description: string;
  html: string;
};

function readPost(file: string): Post {
  const raw = fs.readFileSync(path.join(root, "posts", file), "utf8");
  const { data, content } = matter(raw);
  return {
    slug: file.replace(/\.md$/, ""),
    title: data.title,
    date: String(data.date),
    categories: data.categories ?? [],
    image: data.image,
    description: data.description ?? "",
    html: toHtml(content.trim()),
  };
}

export function getPosts(): Post[] {
  return fs
    .readdirSync(path.join(root, "posts"))
    .filter((f) => f.endsWith(".md"))
    .map(readPost)
    .sort((a, b) => b.date.localeCompare(a.date));
}

export function getPost(slug: string): Post | undefined {
  return getPosts().find((p) => p.slug === slug);
}

export type TeamMember = { slug: string; name: string; role?: string; image?: string; order: number; html: string };

export function getTeam(): TeamMember[] {
  const dir = path.join(root, "team");
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".md"))
    .map((f) => {
      const { data, content } = matter(fs.readFileSync(path.join(dir, f), "utf8"));
      return { slug: f.replace(/\.md$/, ""), name: data.name, role: data.role, image: data.image, order: data.order ?? 99, html: toHtml(content.trim()) };
    })
    .sort((a, b) => a.order - b.order);
}

export const formatDate = (d: string, style: "long" | "month" = "long") =>
  new Date(d).toLocaleDateString("en-GB", style === "month" ? { month: "long", year: "numeric" } : { day: "numeric", month: "long", year: "numeric" });
