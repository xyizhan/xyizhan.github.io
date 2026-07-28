import type { Metadata } from "next";
import Link from "next/link";
import { getAllPosts } from "@/lib/posts";

export const metadata: Metadata = {
  title: "Writing",
  description:
    "Research notes and technical essays by Jiaxiang Liu on recommendation, causality, agents, and learning.",
};

export default function WritingPage() {
  const posts = getAllPosts();

  return (
    <main>
      <section className="page-hero shell">
        <p className="page-kicker">Writing</p>
        <h1>Notes in progress.</h1>
        <p className="page-lead">
          A notebook for ideas on recommendation, causal inference, generative
          models, agents, and sequential decision-making.
        </p>
      </section>

      <section className="section shell full-width-section">
        {posts.length > 0 ? (
          <div className="post-list">
            {posts.map((post) => (
              <article className="post-row" key={post.slug}>
                <time dateTime={post.date}>{post.date}</time>
                <div>
                  <Link href={`/writing/${post.slug}`}>{post.title}</Link>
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
              <p>Notebook status</p>
              <h2>The first note is taking shape.</h2>
              <p>
                Essays and research notes will appear here as they are ready.
                The archive supports dated Markdown posts, topic tags, code,
                figures, and mathematical notation.
              </p>
            </div>
          </div>
        )}
      </section>
    </main>
  );
}
