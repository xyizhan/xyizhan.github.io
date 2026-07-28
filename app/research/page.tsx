import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Research",
  description:
    "Research interests and publications by Jiaxiang Liu at Tsinghua University.",
};

const directions = [
  {
    label: "Personalization",
    title: "Recommender Systems",
    text: "Learning useful representations and decision policies for personalized information access.",
  },
  {
    label: "Decision-making",
    title: "Causal Inference",
    text: "Estimating heterogeneous treatment effects and learning robust policies from observational and randomized data.",
  },
  {
    label: "Foundation models",
    title: "Generative Recommendation & LLM Agents",
    text: "Exploring generative models and autonomous agents as new interfaces for recommendation and decision support.",
  },
  {
    label: "Sequential learning",
    title: "Reinforcement Learning",
    text: "Connecting long-term user value, exploration, and sequential decision-making in interactive systems.",
  },
];

export default function ResearchPage() {
  return (
    <main>
      <section className="page-hero shell">
        <p className="page-kicker">Research</p>
        <h1>Questions before methods.</h1>
        <p className="page-lead">
          I am interested in personalized decision systems that learn from
          imperfect feedback, reason about interventions, and improve through
          interaction.
        </p>
      </section>

      <section className="section shell full-width-section">
        <div className="section-heading">
          <p className="section-number">01</p>
          <h2>Current directions</h2>
        </div>
        <div className="research-grid">
          {directions.map((direction) => (
            <article className="research-item" key={direction.title}>
              <p>{direction.label}</p>
              <h3>{direction.title}</h3>
              <p>{direction.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section shell" aria-labelledby="publication-heading">
        <div className="section-heading">
          <p className="section-number">02</p>
          <h2 id="publication-heading">Publication</h2>
        </div>
        <article className="publication-card">
          <div className="publication-meta">
            <span>SIGIR 2026</span>
            <span>pp. 4758–4762</span>
          </div>
          <h3>
            Enhancing Multi-Valued Treatment Uplift Modeling with Knowledge
            Sharing and RCT Data
          </h3>
          <p className="authors">
            <strong>Jiaxiang Liu</strong>, Luo He, Zhenghao Zeng, Deqiang Kong,
            Funan Mu, Jiaming Zhang, Zilong Lu, Peng Jiang, and Hongyan Liu
          </p>
          <p className="venue">
            Proceedings of the 49th International ACM SIGIR Conference on
            Research and Development in Information Retrieval.
          </p>
          <div className="publication-links">
            <a href="https://doi.org/10.1145/3805712.3808440">
              DOI: 10.1145/3805712.3808440{" "}
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </article>
      </section>
    </main>
  );
}
