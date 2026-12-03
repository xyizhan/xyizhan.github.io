import type { Metadata } from "next";
import cvData from "@/cv/data.json";

export const metadata: Metadata = {
  title: "Publications",
  description:
    "A visual overview of Jiaxiang Liu's publications, research models, and abstracts.",
};

export default function PublicationsPage() {
  const publication = cvData.publications[0];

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
              <span>{publication.venueShort}</span>
              <span>{publication.type}</span>
            </div>

            <h2>
              {publication.title}
            </h2>

            <p className="gallery-authors">
              {publication.authors.map((author, index) => (
                <span key={author}>
                  {author === cvData.profile.name ? <strong>{author}</strong> : author}
                  {index < publication.authors.length - 1 ? ", " : ""}
                </span>
              ))}
            </p>

            <div className="gallery-keywords" aria-label="Keywords">
              {publication.keywords.map((keyword) => (
                <span key={keyword}>{keyword}</span>
              ))}
            </div>

            <div className="brief-block">
              <h3>In brief</h3>
              <p>
                {publication.summary}
              </p>
            </div>

            <details className="abstract-disclosure">
              <summary>Read full abstract</summary>
              <p>
                {publication.abstract}
              </p>
            </details>

            <div className="gallery-actions">
              <a href={`https://doi.org/${publication.doi}`}>
                DOI: {publication.doi}{" "}
                <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </article>
      </section>
    </main>
  );
}
