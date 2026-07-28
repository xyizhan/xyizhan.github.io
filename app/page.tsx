import { Bodoni_Moda } from "next/font/google";
import Link from "next/link";

const displayName = Bodoni_Moda({
  subsets: ["latin"],
  display: "swap",
});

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
          <div className="identity-title">
            <h1
              className={displayName.className}
              id="intro-title"
              style={{ fontFamily: displayName.style.fontFamily }}
            >
              Jiaxiang Liu
            </h1>
            <p className="chinese-name" lang="zh-CN">
              刘家祥
            </p>
          </div>
          <p className="compact-role">
            PhD Student in Management Science and Engineering
          </p>
          <p className="compact-bio">
            I am a PhD student in Information Systems at Tsinghua University,
            advised by{" "}
            <a href="https://www.sem.tsinghua.edu.cn/info/1210/32067.htm">
              Prof. Hongyan Liu
            </a>
            . My research interests include recommender systems, causal
            inference, generative recommendation, LLM agents, and reinforcement
            learning. I explore how causal learning and modern foundation
            models can improve personalized decision-making.
          </p>
          <div className="compact-links" aria-label="Contact and profile links">
            <a
              className="email-address"
              href="mailto:jiaxiang24@mails.tsinghua.edu.cn"
            >
              jiaxiang24@mails.tsinghua.edu.cn
            </a>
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
            <Link href="/publications">
              Visual overview <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
