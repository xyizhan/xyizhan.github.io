import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Publications",
  description:
    "A visual overview of Jiaxiang Liu's publications, research models, and abstracts.",
};

export default function PublicationsPage() {
  return (
    <main className="publications-page">
      <section className="publications-intro shell">
        <div>
          <p className="page-kicker">Publication gallery</p>
          <h1>Publications</h1>
        </div>
        <p>
          A visual index of research papers, centered on each work&apos;s core
          model and contribution.
        </p>
      </section>

      <section className="publication-gallery shell" aria-label="Publications">
        <article className="publication-showcase">
          <div className="publication-visual">
            <img
              src="/publications/camu-framework.png"
              alt="Overall framework of CAMU and CAMUER, showing the shared representation network, observational and randomized trial prediction networks, attention alignment, and distillation"
            />
            <div className="figure-note">
              <span>Core model</span>
              <p>
                CAMU / CAMUER combines shared representations, treatment-aware
                attention, and knowledge transfer from randomized trial data.
              </p>
            </div>
          </div>

          <div className="publication-story">
            <div className="gallery-meta">
              <span>01</span>
              <span>SIGIR 2026</span>
              <span>Conference paper</span>
            </div>

            <h2>
              Enhancing Multi-Valued Treatment Uplift Modeling with Knowledge
              Sharing and RCT Data
            </h2>

            <p className="gallery-authors">
              <strong>Jiaxiang Liu</strong>, Luo He, Zhenghao Zeng, Deqiang Kong,
              Funan Mu, Jiaming Zhang, Zilong Lu, Peng Jiang, and Hongyan Liu
            </p>

            <div className="gallery-keywords" aria-label="Keywords">
              <span>Uplift Modeling</span>
              <span>Causal Inference</span>
              <span>RCT Data</span>
            </div>

            <div className="brief-block">
              <h3>In brief</h3>
              <p>
                CAMU combines codebook-enhanced representations with
                cross-treatment self-attention to address sparsity and
                imbalance in multi-valued treatment uplift modeling. CAMUER
                further transfers unbiased signals from randomized trial data.
              </p>
            </div>

            <details className="abstract-disclosure">
              <summary>Read full abstract</summary>
              <p>
                Uplift modeling estimates individual-level treatment effects
                for personalized decisions in applications such as marketing
                and healthcare. Beyond binary treatments, many applications
                involve multi-valued treatments. As data are split across more
                groups, sparsity and imbalance pose challenges. We propose CAMU,
                which combines a Codebook-enhanced representation network that
                anchors representations across mini-batches to stabilize
                learning and facilitate distribution alignment, and a
                Cross-Treatment Self-Attention enhanced prediction network for
                treatment-aware knowledge sharing. We extend CAMU to CAMUER,
                which transfers unbiased signals from randomized controlled
                trial data via attention alignment and prediction-consistency
                distillation. The proposed model is deployed in Kuaishou&apos;s
                ad-serving system, serving tens of millions of users. Offline
                experiments and a large-scale online A/B test demonstrate
                consistent gains over baselines.
              </p>
            </details>

            <div className="gallery-actions">
              <a href="https://doi.org/10.1145/3805712.3808440">
                DOI: 10.1145/3805712.3808440{" "}
                <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </article>
      </section>
    </main>
  );
}
