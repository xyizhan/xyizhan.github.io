import Link from "next/link";
import cvData from "@/cv/data.json";

const { profile } = cvData;

const news = [
  {
    date: "Nov 2026",
    body: (
      <>
        One paper accepted to <strong>AAAI 2027</strong>, Main Technical
        Track.
      </>
    ),
  },
  {
    date: "Sep 2026",
    body: (
      <>
        Started my PhD in Information Systems at Tsinghua University, advised
        by Prof. Hongyan Liu.
      </>
    ),
  },
  {
    date: "Jul 2026",
    body: (
      <>
        CAMU, our multi-valued treatment uplift model deployed at Kuaishou,
        appears at <strong>SIGIR 2026</strong>.
      </>
    ),
  },
  {
    date: "Jun 2026",
    body: (
      <>
        Received my Master of Management from Tsinghua University and was
        named an Outstanding Graduate.
      </>
    ),
  },
];

// Forthcoming papers stay off the homepage until their details are public.
const publications = cvData.publications
  .filter((pub) => !("status" in pub))
  .sort((a, b) => b.year - a.year);

function formatPeriod(period: string) {
  return period.replace(/\s*-\s*/, " – ");
}

function shortField(field: string) {
  const match = field.match(/\(([^)]+)\)/);
  return match ? match[1] : field;
}

function Icon({ name }: { name: "mail" | "cv" | "github" }) {
  const common = {
    width: 15,
    height: 15,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.7,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
  };

  if (name === "mail") {
    return (
      <svg {...common}>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m3.5 6.5 8.5 6.5 8.5-6.5" />
      </svg>
    );
  }

  if (name === "cv") {
    return (
      <svg {...common}>
        <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" />
        <path d="M14 3v5h5M9 13h6M9 17h6" />
      </svg>
    );
  }

  return (
    <svg {...common}>
      <path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21" />
    </svg>
  );
}

export default function Home() {
  return (
    <main className="home shell">
      <section className="home-row home-hero" aria-labelledby="intro-title">
        <div className="home-aside">
          <img
            className="home-photo"
            src="/profile.jpg"
            alt="Portrait of Jiaxiang Liu"
          />
        </div>

        <div className="home-main">
          <h1 id="intro-title" className="home-name">
            {profile.name}
            <span lang="zh-CN">{profile.nameZh}</span>
          </h1>
          <p className="home-role">PhD Student in Information Systems</p>
          <p className="home-affiliation">
            School of Economics and Management, Tsinghua University
          </p>

          <div className="home-bio">
            <p>
              I am a PhD student in Information Systems at the School of
              Economics and Management, Tsinghua University, advised by{" "}
              <a href={profile.advisorUrl}>Prof. Hongyan Liu</a>. Before that,
              I received my Master of Management from Tsinghua University and
              my Bachelor&apos;s degree from Beihang University.
            </p>
            <p>
              My research sits at the intersection of causal inference and
              recommender systems. I study how causal learning and modern
              foundation models can make personalized decision-making more
              reliable. My work on uplift modeling has been deployed in
              Kuaishou&apos;s advertising system, serving tens of millions of
              users.
            </p>
          </div>

          <dl className="home-interests">
            <dt>Interests</dt>
            <dd>
              <ul>
                {profile.researchInterests.map((interest) => (
                  <li key={interest}>{interest}</li>
                ))}
              </ul>
            </dd>
          </dl>

          <ul className="home-links" aria-label="Contact and profile links">
            <li>
              <a href={`mailto:${profile.email}`}>
                <Icon name="mail" />
                {profile.email}
              </a>
            </li>
            <li>
              <Link href="/cv">
                <Icon name="cv" />
                CV
              </Link>
            </li>
            <li>
              <a href={`https://github.com/${profile.github}`}>
                <Icon name="github" />
                GitHub
              </a>
            </li>
          </ul>
        </div>
      </section>

      <section className="home-row home-section" aria-labelledby="news-title">
        <h2 id="news-title" className="home-aside">News</h2>
        <ul className="home-main news-list">
          {news.map((item) => (
            <li key={item.date}>
              <time>{item.date}</time>
              <p>{item.body}</p>
            </li>
          ))}
        </ul>
      </section>

      <section
        className="home-row home-section"
        aria-labelledby="publications-title"
      >
        <div className="home-aside">
          <h2 id="publications-title">Publications</h2>
          <Link className="aside-link" href="/publications">
            Visual overview →
          </Link>
        </div>
        <ol className="home-main pub-list">
          {publications.map((pub) => {

            return (
              <li key={pub.key} className="pub">
                <p className="pub-venue">
                  <span className="pub-badge">{pub.venueShort}</span>
                  <span>{pub.type}</span>
                </p>
                <h3>{pub.title}</h3>
                <p className="pub-authors">
                  {pub.authors.map((author, index) => (
                    <span key={author}>
                      {author === profile.name ? (
                        <strong>{author}</strong>
                      ) : (
                        author
                      )}
                      {index < pub.authors.length - 1 ? ", " : ""}
                    </span>
                  ))}
                </p>
                <p className="pub-summary">{pub.summary}</p>
                <div className="pub-actions">
                  {"doi" in pub ? (
                    <a href={`https://doi.org/${pub.doi}`}>DOI</a>
                  ) : null}
                  {pub.key === "liu2026camu" ? (
                    <Link href="/publications">Framework</Link>
                  ) : null}
                  {"abstract" in pub ? (
                    <details>
                      <summary>Abstract</summary>
                      <p>{pub.abstract}</p>
                    </details>
                  ) : null}
                </div>
              </li>
            );
          })}
        </ol>
      </section>

      <section
        className="home-row home-section"
        aria-labelledby="education-title"
      >
        <h2 id="education-title" className="home-aside">Education</h2>
        <ul className="home-main entry-list">
          {cvData.education.map((edu) => {
            const advisor = edu.details.find((d) => d.startsWith("Advisor"));
            const meta = [
              edu.gpa ? `GPA ${edu.gpa.split(" ")[0]}` : null,
              edu.rank ? `Rank ${edu.rank}` : null,
              edu.gpa ? null : advisor,
            ].filter(Boolean);

            return (
              <li key={`${edu.institution}-${edu.degree}`} className="entry">
                <div>
                  <h3>
                    {edu.degree}, {shortField(edu.field)}
                  </h3>
                  <p>
                    {edu.institution}
                    {meta.length ? (
                      <span className="entry-meta"> · {meta.join(" · ")}</span>
                    ) : null}
                  </p>
                </div>
                <time>{formatPeriod(edu.period)}</time>
              </li>
            );
          })}
        </ul>
      </section>

      <section
        className="home-row home-section"
        aria-labelledby="honors-title"
      >
        <h2 id="honors-title" className="home-aside">Honors</h2>
        <ul className="home-main entry-list entry-list-tight">
          {cvData.awards.map((award) => (
            <li key={award.title} className="entry">
              <div>
                <h3>{award.title}</h3>
                <p>{award.organization}</p>
              </div>
              <time>{formatPeriod(award.year)}</time>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
