import type { Metadata } from "next";
import Image from "next/image";
import cvData from "@/cv/data.json";

export const metadata: Metadata = {
  title: "Curriculum Vitae",
  description:
    "Curriculum vitae of Jiaxiang Liu, PhD student in Information Systems at Tsinghua University.",
};

type Experience = (typeof cvData.researchExperience)[number];

function ExperienceEntry({ entry }: { entry: Experience }) {
  return (
    <article className="web-cv-entry">
      <div className="web-cv-entry-heading">
        <div>
          <h3>{entry.title}</h3>
          <p>
            {entry.organization}
            {entry.location ? ` · ${entry.location}` : ""}
          </p>
        </div>
        <time>{entry.period}</time>
      </div>
      <p className="web-cv-summary">{entry.summary}</p>
      <ul>
        {entry.highlights.map((highlight) => (
          <li key={highlight}>{highlight}</li>
        ))}
      </ul>
    </article>
  );
}

export default function CvPage() {
  const { profile } = cvData;

  return (
    <main className="web-cv-page">
      <section className="web-cv-hero shell" aria-labelledby="cv-title">
        <Image
          className="web-cv-portrait"
          src="/profile.jpg"
          alt={`Portrait of ${profile.name}`}
          width={472}
          height={590}
          priority
        />

        <div className="web-cv-identity">
          <p className="page-kicker">Curriculum Vitae</p>
          <div className="web-cv-title-line">
            <h1 id="cv-title">{profile.name}</h1>
            <span lang="zh-CN">{profile.nameZh}</span>
          </div>
          <p className="web-cv-headline">{profile.headline}</p>
          <p className="web-cv-affiliation">{profile.affiliation}</p>
          <p className="web-cv-introduction">{profile.summary}</p>
        </div>

        <address className="web-cv-contact">
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
          <a href={`https://${profile.website}`}>{profile.website}</a>
          <a href={`https://github.com/${profile.github}`}>
            github.com/{profile.github}
          </a>
          <span>{profile.location}</span>
        </address>
      </section>

      <div className="web-cv-body shell">
        <aside className="web-cv-sidebar" aria-label="CV overview">
          <section>
            <h2>Research interests</h2>
            <ul className="web-cv-tags">
              {profile.researchInterests.map((interest) => (
                <li key={interest}>{interest}</li>
              ))}
            </ul>
          </section>

          <section>
            <h2>Education</h2>
            <div className="web-cv-education-list">
              {cvData.education.map((entry) => (
                <article key={`${entry.institution}-${entry.degree}`}>
                  <time>{entry.period}</time>
                  <h3>{entry.institution}</h3>
                  <p>
                    {entry.degree} in {entry.field}
                  </p>
                  {entry.gpa || entry.rank ? <dl>
                    {entry.gpa ? <div>
                      <dt>GPA</dt>
                      <dd>{entry.gpa}</dd>
                    </div> : null}
                    {entry.rank ? (
                      <div>
                        <dt>Rank</dt>
                        <dd>{entry.rank}</dd>
                      </div>
                    ) : null}
                  </dl> : null}
                </article>
              ))}
            </div>
          </section>

          <section>
            <h2>Skills</h2>
            <div className="web-cv-skills">
              {cvData.skills.map((skill) => (
                <div key={skill.category}>
                  <h3>{skill.category}</h3>
                  <p>{skill.items.join(" · ")}</p>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2>Languages</h2>
            <ul className="web-cv-plain-list">
              {cvData.languages.map((language) => (
                <li key={language}>{language}</li>
              ))}
            </ul>
          </section>
        </aside>

        <div className="web-cv-main">
          <section className="web-cv-section">
            <div className="web-cv-section-title">
              <span>01</span>
              <h2>Publications</h2>
            </div>
            {cvData.publications.map((publication) => (
              <article className="web-cv-publication" key={publication.doi}>
                <div className="web-cv-publication-meta">
                  <span>{publication.venueShort}</span>
                  <span>{publication.type}</span>
                </div>
                <h3>{publication.title}</h3>
                <p className="web-cv-authors">
                  {publication.authors.map((author, index) => (
                    <span key={author}>
                      {author === profile.name ? <strong>{author}</strong> : author}
                      {index < publication.authors.length - 1 ? ", " : ""}
                    </span>
                  ))}
                </p>
                <p>{publication.summary}</p>
                <a href={`https://doi.org/${publication.doi}`}>
                  DOI: {publication.doi} <span aria-hidden="true">↗</span>
                </a>
              </article>
            ))}
          </section>

          <section className="web-cv-section">
            <div className="web-cv-section-title">
              <span>02</span>
              <h2>Research experience</h2>
            </div>
            {cvData.researchExperience.map((entry) => (
              <ExperienceEntry entry={entry} key={entry.title} />
            ))}
          </section>

          <section className="web-cv-section">
            <div className="web-cv-section-title">
              <span>03</span>
              <h2>Industry experience</h2>
            </div>
            {cvData.industryExperience.map((entry) => (
              <ExperienceEntry entry={entry} key={entry.title} />
            ))}
          </section>

          <section className="web-cv-section">
            <div className="web-cv-section-title">
              <span>04</span>
              <h2>Selected projects</h2>
            </div>
            {cvData.projects.map((project) => (
              <article className="web-cv-entry" key={project.title}>
                <div className="web-cv-entry-heading">
                  <div>
                    <h3>{project.title}</h3>
                    <p>{project.role}</p>
                  </div>
                  <time>{project.period}</time>
                </div>
                <p className="web-cv-summary">{project.summary}</p>
                <ul>
                  {project.highlights.map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>
              </article>
            ))}
          </section>

          <section className="web-cv-section">
            <div className="web-cv-section-title">
              <span>05</span>
              <h2>Honors and awards</h2>
            </div>
            <div className="web-cv-awards">
              {cvData.awards.map((award) => (
                <article key={award.title}>
                  <time>{award.year}</time>
                  <div>
                    <h3>{award.title}</h3>
                    <p>{award.organization}</p>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="web-cv-section">
            <div className="web-cv-section-title">
              <span>06</span>
              <h2>Leadership and service</h2>
            </div>
            {cvData.leadership.map((entry) => (
              <article className="web-cv-entry" key={entry.title}>
                <div className="web-cv-entry-heading">
                  <div>
                    <h3>{entry.title}</h3>
                    <p>{entry.organization}</p>
                  </div>
                  <time>{entry.period}</time>
                </div>
                <ul>
                  {entry.highlights.map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>
              </article>
            ))}
          </section>
        </div>
      </div>
    </main>
  );
}
