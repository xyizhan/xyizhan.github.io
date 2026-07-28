export default function Home() {
  return (
    <main className="compact-home shell">
      <section className="compact-intro" aria-labelledby="intro-title">
        <div className="home-ornament" aria-hidden="true">
          <span className="orbit orbit-top" />
          <span className="orbit orbit-bottom" />
          <span className="ornament-axis axis-vertical" />
          <span className="ornament-axis axis-horizontal" />
          <span className="ornament-axis axis-diagonal-top" />
          <span className="ornament-axis axis-diagonal-bottom" />
          <span className="ornament-node node-top" />
          <span className="ornament-node node-center" />
        </div>

        <img
          className="compact-portrait"
          src="/profile.jpg"
          alt="Portrait of Jiaxiang Liu"
        />

        <div className="home-copy">
          <p className="compact-kicker">
            Information Systems · Tsinghua University
          </p>
          <h1 id="intro-title">Jiaxiang Liu</h1>
          <p className="compact-role">
            PhD Student in Management Science and Engineering
          </p>
          <p className="compact-interests" aria-label="Research interests">
            Recommender Systems <span>·</span> Causal Inference <span>·</span>{" "}
            Generative Recommendation <span>·</span> LLM Agents <span>·</span>{" "}
            Reinforcement Learning
          </p>
          <div className="compact-links" aria-label="Contact and profile links">
            <a href="mailto:jiaxiang24@mails.tsinghua.edu.cn">Email</a>
            <a href="https://github.com/xyizhan">GitHub</a>
          </div>
        </div>
      </section>

      <section className="compact-publication" aria-labelledby="publication-title">
        <div className="compact-label">
          <h2 id="publication-title">Publication</h2>
          <span>SIGIR 2026</span>
        </div>
        <div className="compact-paper">
          <h3>
            Enhancing Multi-Valued Treatment Uplift Modeling with Knowledge
            Sharing and RCT Data
          </h3>
          <p>
            <strong>Jiaxiang Liu</strong> et al. · Proceedings of the 49th ACM
            SIGIR Conference, pp. 4758–4762.
          </p>
          <div className="compact-links">
            <a href="https://doi.org/10.1145/3805712.3808440">
              DOI <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
