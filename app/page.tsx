import Link from "next/link";

const interests = [
  "Recommender Systems",
  "Causal Inference",
  "Generative Recommendation",
  "LLM Agents",
  "Reinforcement Learning",
];

export default function Home() {
  return (
    <main>
      <section className="hero shell" aria-labelledby="intro-title">
        <div className="portrait-wrap">
          <img
            className="portrait"
            src="/profile.jpg"
            alt="Portrait of Jiaxiang Liu"
          />
          <p className="portrait-caption">Beijing, China</p>
        </div>

        <div className="hero-copy">
          <p className="eyebrow">Information Systems · Tsinghua University</p>
          <h1 id="intro-title">Jiaxiang Liu</h1>
          <p className="chinese-name">刘家祥</p>
          <p className="role">
            PhD Student in Management Science and Engineering
          </p>
          <p className="intro">
            I am a PhD student in Information Systems at Tsinghua University.
            My research explores how causal learning and modern foundation
            models can improve personalized decision-making.
          </p>

          <div className="link-row" aria-label="Contact and profile links">
            <a href="mailto:jiaxiang24@mails.tsinghua.edu.cn">Email</a>
            <a href="https://github.com/xyizhan">GitHub</a>
            <a href="https://doi.org/10.1145/3805712.3808440">DOI</a>
          </div>
        </div>
      </section>

      <section className="section shell" aria-labelledby="interests-title">
        <div className="section-heading">
          <p className="section-number">01</p>
          <h2 id="interests-title">Research interests</h2>
        </div>
        <div className="interest-list">
          {interests.map((interest) => (
            <span key={interest}>{interest}</span>
          ))}
        </div>
      </section>

      <section className="section shell" aria-labelledby="publication-title">
        <div className="section-heading">
          <p className="section-number">02</p>
          <h2 id="publication-title">Selected publication</h2>
        </div>

        <article className="publication-card">
          <div className="publication-meta">
            <span>SIGIR 2026</span>
            <span>Conference paper</span>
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
            Research and Development in Information Retrieval, pp. 4758–4762.
          </p>
          <div className="publication-links">
            <a href="https://doi.org/10.1145/3805712.3808440">
              View publication <span aria-hidden="true">↗</span>
            </a>
            <Link href="/research">
              Research details <span aria-hidden="true">→</span>
            </Link>
          </div>
        </article>
      </section>

      <section className="section shell split-section" aria-labelledby="news-title">
        <div className="section-heading">
          <p className="section-number">03</p>
          <h2 id="news-title">Updates</h2>
        </div>
        <div className="update-list">
          <div className="update">
            <time dateTime="2026-07">Jul 2026</time>
            <p>
              Our work on multi-valued treatment uplift modeling appeared at
              SIGIR 2026.
            </p>
          </div>
          <Link className="writing-callout" href="/writing">
            <span>Writing</span>
            <strong>Research notes and technical essays</strong>
            <small>Visit the notebook →</small>
          </Link>
        </div>
      </section>
    </main>
  );
}
