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
  // Which part of the banner photo stays in view: a CSS object-position,
  // such as "center 30%". Optional; the middle is kept otherwise.
  imagePosition?: string;
  introHtml: string;
  html: string;
  // Support guides only: "all", or the services to list (with optional
  // page-specific descriptions).
  services?: "all" | { id: string; description?: string }[];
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
    imagePosition: data.image_position,
    introHtml: toHtml(intro.trim()),
    html: toHtml(body.trim()),
    services: data.services,
  };
}

export type WallSalon = { name: string; type?: string; town?: string; quote?: string; logo?: string; url?: string };
export type WallJoin = { heading: string; text: string; steps: { title: string; text: string }[]; next: string; outro: string };
export type Wall = Page & {
  aboutHeading: string;
  points: { icon: string; title: string; text: string }[];
  join: WallJoin;
  salons: WallSalon[];
};

// The Wall of Solidarity: its page (content/pages/wall-of-solidarity.md) and
// the salons on it (content/wall-salons.md).
export function getWall(): Wall {
  const { data } = matter(fs.readFileSync(path.join(root, "pages", "wall-of-solidarity.md"), "utf8"));
  const { data: salons } = matter(fs.readFileSync(path.join(root, "wall-salons.md"), "utf8"));
  return { ...getPage("wall-of-solidarity"), aboutHeading: data.about_heading, points: data.points ?? [], join: data.join, salons: salons.salons ?? [] };
}

export type SupportArea = { id: string; name: string; note?: string };
export type SupportService = {
  id: string;
  name: string;
  area: string;
  url?: string;
  website?: string;
  phones?: { number: string; label?: string; text?: boolean }[];
  email?: string;
  hours?: string;
  tags?: string[];
  description: string;
  note?: string;
};

// The directory of support services, from content/support-services.md.
export function getSupportServices(): { areas: SupportArea[]; services: SupportService[] } {
  const { data } = matter(fs.readFileSync(path.join(root, "support-services.md"), "utf8"));
  return { areas: data.areas ?? [], services: data.services ?? [] };
}

export type Post = {
  slug: string;
  title: string;
  date: string;
  categories: string[];
  image?: string;
  description: string;
  author?: string; // a team member's file name, e.g. "rebecca-halford"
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
    author: data.author,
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

// imagePosition (image_position in the file) says which part of their photo
// to keep in view, such as "80% 30%"; the top is kept otherwise. avatar is a
// photo of just that person, for author bylines. summary is the
// first paragraph of their bio, for the author box under news posts.
// shortBio (short_bio in the file) is the shorter bio in the About page pop-up;
// without one, the first two paragraphs of the full bio show there.
export type TeamMember = { slug: string; name: string; role?: string; image?: string; imagePosition?: string; avatar?: string; order: number; html: string; summaryHtml: string; shortBioHtml: string };

export function getTeam(): TeamMember[] {
  const dir = path.join(root, "team");
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".md"))
    .map((f) => {
      const { data, content } = matter(fs.readFileSync(path.join(dir, f), "utf8"));
      const body = content.trim();
      return { slug: f.replace(/\.md$/, ""), name: data.name, role: data.role, image: data.image, imagePosition: data.image_position, avatar: data.avatar, order: data.order ?? 99, html: toHtml(body), summaryHtml: toHtml(body.split(/\n\s*\n/)[0]), shortBioHtml: toHtml((data.short_bio ?? body.split(/\n\s*\n/).slice(0, 2).join("\n\n")).trim()) };
    })
    .sort((a, b) => a.order - b.order);
}

export function getTeamMember(slug?: string): TeamMember | undefined {
  return slug ? getTeam().find((m) => m.slug === slug) : undefined;
}

export const getPostsBy = (author: string) => getPosts().filter((p) => p.author === author);

export const formatDate = (d: string, style: "long" | "month" = "long") =>
  new Date(d).toLocaleDateString("en-GB", style === "month" ? { month: "long", year: "numeric" } : { day: "numeric", month: "long", year: "numeric" });

export type HelpLocation = { id: string; name: string; label?: string; nation: string; area?: string };
export type HelpNation = { id: string; name: string; helpline: string; chat?: { name: string; url: string; detail: string }; directory?: { url: string; detail: string } };
export type HelpPage = {
  eyebrow: string;
  locations: HelpLocation[];
  nations: HelpNation[];
  title: string;
  tabTitle: string;
  localAreas: string[];
  introHtml: string;
  emergencyHtml: string;
  safety: string;
  someoneElseHtml: string;
};

// The page reached by scanning a salon sticker, from content/pages/help.md.
export function getHelpPage(): HelpPage {
  const { data, content } = matter(fs.readFileSync(path.join(root, "pages", "help.md"), "utf8"));
  return {
    eyebrow: data.eyebrow ?? "",
    locations: data.locations ?? [],
    nations: data.nations ?? [],
    title: data.title,
    tabTitle: data.tab_title ?? "It's Not Gossip",
    localAreas: data.local_areas ?? [],
    introHtml: toHtml(content.trim()),
    emergencyHtml: toInlineHtml(data.emergency ?? ""),
    safety: data.safety ?? "",
    someoneElseHtml: toInlineHtml(data.someone_else ?? ""),
  };
}
