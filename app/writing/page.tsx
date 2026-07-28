import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Writing",
  description:
    "Research notes and technical essays by Jiaxiang Liu on recommendation, causality, agents, and learning.",
};

export default function WritingPage() {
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
        <div className="writing-empty">
          <div>
            <p>Notebook status</p>
            <h2>The first note is taking shape.</h2>
            <p>
              Essays and research notes will appear here as they are ready. The
              archive is prepared for dated posts, topic tags, code, figures,
              and mathematical notation.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
