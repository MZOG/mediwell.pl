import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { marked } from "marked";

/**
 * Wpisy bloga to pliki Markdown w `content/blog/<slug>.md`.
 * Frontmatter: title, excerpt, category, date (RRRR-MM-DD), opcjonalnie draft: true.
 */
const BLOG_DIR = path.join(process.cwd(), "content/blog");

export type PostMeta = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readingTime: number;
};

export type Post = PostMeta & { html: string };

function readPost(slug: string): Post | undefined {
  const file = path.join(BLOG_DIR, `${slug}.md`);
  if (!fs.existsSync(file)) return undefined;

  const { data, content } = matter(fs.readFileSync(file, "utf8"));
  if (data.draft) return undefined;

  const words = content.split(/\s+/).filter(Boolean).length;
  return {
    slug,
    title: String(data.title ?? slug),
    excerpt: String(data.excerpt ?? ""),
    category: String(data.category ?? "Blog"),
    date: data.date instanceof Date ? data.date.toISOString().slice(0, 10) : String(data.date ?? ""),
    readingTime: Math.max(1, Math.round(words / 200)),
    html: marked.parse(content, { async: false }),
  };
}

export function getAllPosts(): Post[] {
  return fs
    .readdirSync(BLOG_DIR)
    .filter((f) => f.endsWith(".md"))
    .map((f) => readPost(f.replace(/\.md$/, "")))
    .filter((p): p is Post => !!p)
    .sort((a, b) => b.date.localeCompare(a.date));
}

export function getPost(slug: string) {
  return readPost(slug);
}

export function formatDate(iso: string) {
  return new Intl.DateTimeFormat("pl-PL", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(iso));
}
