import type { Metadata } from "next";
import Link from "next/link";
import { getAllPosts } from "@/lib/posts";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Blog posts by Jiaxiang Liu on recommendation, causality, agents, and learning.",
};

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <main>
      <section className="page-hero shell">
        <p className="page-kicker">Blog</p>
        <h1>Notes and ideas.</h1>
        <p className="page-lead">
          An index of posts on recommendation, causal inference, generative
          models, agents, and sequential decision-making.
        </p>
        <p className="page-lead">
          <a href="/reading/" lang="zh-CN">原文画廊</a>
          {" · "}An illustrated reading list of AI essays and interactive research.
        </p>
      </section>

      <section className="section shell full-width-section blog-index">
        {posts.length > 0 ? (
          <div className="post-list">
            {posts.map((post) => (
              <article className="post-row" key={post.slug}>
                <time dateTime={post.date}>{post.date}</time>
                <div>
                  <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                  <p>{post.description}</p>
                  {post.tags.length > 0 && (
                    <div className="post-tags" aria-label="Topics">
                      {post.tags.map((tag) => (
                        <span key={tag}>{tag}</span>
                      ))}
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="writing-empty">
            <div>
              <p>Blog index</p>
              <h2>Posts will appear here.</h2>
              <p>
                New Markdown posts are added to this index automatically, with
                support for dates, topic tags, code, figures, and mathematical
                notation.
              </p>
            </div>
          </div>
        )}
      </section>
    </main>
  );
}
