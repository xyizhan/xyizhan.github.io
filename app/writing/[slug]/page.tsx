import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllPosts, getPost, renderMarkdown } from "@/lib/posts";

export const dynamicParams = false;

export function generateStaticParams() {
  const posts = getAllPosts();
  return posts.length > 0
    ? posts.map((post) => ({ slug: post.slug }))
    : [{ slug: "_empty" }];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);

  if (!post) return {};

  return {
    title: post.title,
    description: post.description,
  };
}

export default async function PostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPost(slug);

  if (!post) notFound();

  const html = await renderMarkdown(post.content);

  return (
    <main className="post-page shell">
      <Link className="back-link" href="/writing">
        ← All writing
      </Link>
      <header className="post-header">
        <time dateTime={post.date}>{post.date}</time>
        <h1>{post.title}</h1>
        <p>{post.description}</p>
        {post.tags.length > 0 && (
          <div className="post-tags" aria-label="Topics">
            {post.tags.map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </div>
        )}
      </header>
      <article
        className="prose"
        dangerouslySetInnerHTML={{ __html: html }}
      />
    </main>
  );
}
