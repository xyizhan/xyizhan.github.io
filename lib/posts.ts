import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { marked } from "marked";

const postsDirectory = path.join(process.cwd(), "content", "posts");

export type Post = {
  slug: string;
  title: string;
  description: string;
  date: string;
  tags: string[];
  content: string;
};

function readPost(filename: string): Post {
  const slug = filename.replace(/\.md$/, "");
  const source = fs.readFileSync(path.join(postsDirectory, filename), "utf8");
  const { data, content } = matter(source);

  return {
    slug,
    title: String(data.title ?? slug),
    description: String(data.description ?? ""),
    date: String(data.date ?? ""),
    tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
    content,
  };
}

export function getAllPosts(): Post[] {
  if (!fs.existsSync(postsDirectory)) return [];

  return fs
    .readdirSync(postsDirectory)
    .filter((filename) => filename.endsWith(".md") && !filename.startsWith("_"))
    .filter((filename) => {
      const source = fs.readFileSync(path.join(postsDirectory, filename), "utf8");
      return matter(source).data.published !== false;
    })
    .map(readPost)
    .sort((a, b) => b.date.localeCompare(a.date));
}

export function getPost(slug: string): Post | undefined {
  return getAllPosts().find((post) => post.slug === slug);
}

export async function renderMarkdown(content: string) {
  return marked.parse(content, {
    gfm: true,
    breaks: false,
  });
}
