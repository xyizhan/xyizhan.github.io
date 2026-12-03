import { readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";

const scriptDirectory = path.dirname(fileURLToPath(import.meta.url));
const cvRoot = path.resolve(scriptDirectory, "..");
const data = JSON.parse(await readFile(path.join(cvRoot, "data.json"), "utf8"));

// Private contact details (e.g. phone) live in the git-ignored private.json
// so they reach the local PDFs but never the public repository.
try {
  const privateData = JSON.parse(
    await readFile(path.join(cvRoot, "private.json"), "utf8"),
  );
  Object.assign(data.profile, privateData.profile);
} catch (error) {
  if (error.code !== "ENOENT") throw error;
}

function tex(value) {
  return String(value)
    .replaceAll("\\", "\\textbackslash{}")
    .replaceAll("&", "\\&")
    .replaceAll("%", "\\%")
    .replaceAll("$", "\\$")
    .replaceAll("#", "\\#")
    .replaceAll("_", "\\_")
    .replaceAll("{", "\\{")
    .replaceAll("}", "\\}")
    .replaceAll("~", "\\textasciitilde{}")
    .replaceAll("^", "\\textasciicircum{}");
}

function academicItems(items) {
  if (!items?.length) return "";
  return `\\begin{itemize}\n${items.map((item) => `  \\item ${tex(item)}`).join("\n")}\n\\end{itemize}`;
}

function academicEntry(entry, subtitle) {
  const heading = [entry.title, entry.organization]
    .filter(Boolean)
    .map(tex)
    .join(" --- ");
  const meta = [subtitle, entry.location].filter(Boolean).map(tex).join(" · ");
  return `\\cventry{${tex(entry.period)}}{%
  \\entrytitle{${heading}}${meta ? `\\par\\entrymeta{${meta}}` : ""}
  ${entry.summary ? `\\par ${tex(entry.summary)}` : ""}
  ${academicItems(entry.highlights)}
}`;
}

function academicContent() {
  const p = data.profile;
  const education = data.education
    .map((entry) => {
      const facts = [
        `${entry.degree} in ${entry.field}`,
        entry.gpa ? `GPA: ${entry.gpa}` : null,
        entry.rank ? `Rank: ${entry.rank}` : null,
      ].filter(Boolean);
      return `\\cventry{${tex(entry.period)}}{%
  \\entrytitle{${tex(entry.institution)}} \\hfill \\entrymeta{${tex(entry.location)}}\\par
  ${tex(facts.join(" · "))}\\par
  ${academicItems(entry.details)}
}`;
    })
    .join("\n");

  const awards = data.awards
    .map(
      (award) =>
        `\\cventry{${tex(award.year)}}{\\entrytitle{${tex(award.title)}} \\hfill \\entrymeta{${tex(award.organization)}}}`,
    )
    .join("\n");

  const skills = data.skills
    .map(
      (skill) =>
        `\\compactcventry{${tex(skill.category)}}{${tex(skill.items.join(", "))}}`,
    )
    .join("\n");

  return String.raw`\begin{center}
  {\Huge\bfseries ${tex(p.name)}}\\[0.18em]
  {\large ${tex(p.headline)}}\\[0.28em]
  \href{mailto:${p.email}}{${tex(p.email)}} $\mid$
  \href{https://${p.website}}{${tex(p.website)}} $\mid$
  \href{https://github.com/${p.github}}{github.com/${tex(p.github)}} $\mid$
  ${tex(p.phone)}
\end{center}
\vspace{-0.2em}

\cvsection{Research Profile}
${tex(p.summary)}\\[0.3em]
\textbf{Research interests:} ${tex(p.researchInterests.join("; "))}

\cvsection{Education}
\begin{SectionTable}
${education}
\end{SectionTable}

\cvsection{Publications}
\nocite{*}
\printbibliography[heading=none]

\cvsection{Research Experience}
\begin{SectionTable}
${data.researchExperience.map((entry) => academicEntry(entry)).join("\n")}
\end{SectionTable}

\cvsection{Industry Experience}
\begin{SectionTable}
${data.industryExperience.map((entry) => academicEntry(entry)).join("\n")}
\end{SectionTable}

\cvsection{Honors and Awards}
\begin{SectionTable}
${awards}
\end{SectionTable}

\cvsection{Leadership and Service}
\begin{SectionTable}
${data.leadership
  .map((entry, index) =>
    academicEntry({
      ...entry,
      highlights: index === 0 ? entry.highlights.slice(0, 1) : entry.highlights,
    }),
  )
  .join("\n")}
\end{SectionTable}

\cvsectioncompact{Skills and Languages}
\begin{SectionTable}
${skills}
\compactcventry{Languages}{${tex(`${data.languages.join("; ")}; Additional: ${data.interests.join("; ")}`)}}
\end{SectionTable}

\vfill
\begin{center}
  {\small\color{CVGray} Last updated: December 3, 2026}
\end{center}
`;
}

function cvItems(items) {
  if (!items?.length) return "";
  return `\\begin{cvitems}\n${items.map((item) => `  \\item {${tex(item)}}`).join("\n")}\n\\end{cvitems}`;
}

function awesomeEntry({
  title,
  organization,
  location = "",
  period,
  highlights,
  description,
}) {
  return `\\cventry
  {${tex(title)}}
  {${tex(organization)}}
  {${tex(location)}}
  {${tex(period)}}
  {${description ? tex(description) : cvItems(highlights)}}`;
}

function industryContent() {
  const educationEntries = data.education
    .map((entry) =>
      awesomeEntry({
        title: `${entry.degree} in ${entry.field}`,
        organization: entry.institution,
        location: entry.location,
        period: entry.period,
        description: [
          [entry.gpa ? `GPA: ${entry.gpa}` : null, entry.rank ? `Rank: ${entry.rank}` : null]
            .filter(Boolean)
            .join("; "),
          ...(entry.institution === "Tsinghua University"
            ? ["Advisor: Prof. Hongyan Liu; focus on causal learning, recommender systems, and foundation models."]
            : []),
        ].filter(Boolean).join("; "),
      }),
    )
    .join("\n");

  const research = data.researchExperience[0];
  const selectedProject = data.projects[0];
  const paper = data.publications[0];
  const allSkills = data.skills
    .map(
      (skill) =>
        `\\cvskill{${tex(skill.category)}}{${tex(skill.items.join(", "))}}`,
    )
    .join("\n");

  return String.raw`\cvsection{Education}
\begin{cventries}
${educationEntries}
\end{cventries}

\cvsection{Research Experience}
\begin{cventries}
${awesomeEntry({
  ...research,
  title: "Researcher - Causal Uplift Modeling with RCT Data",
  highlights: [research.highlights[1], research.highlights[2], research.highlights[3]],
})}
\end{cventries}

\cvsection{Industry Experience}
\begin{cventries}
${data.industryExperience
  .map((entry, index) =>
    awesomeEntry({
      ...entry,
      highlights: index === 0 ? entry.highlights : entry.highlights.slice(0, 2),
    }),
  )
  .join("\n")}
\end{cventries}

\cvsection{Selected Project and Publication}
\begin{cventries}
${awesomeEntry({
  title: selectedProject.role,
  organization: selectedProject.title,
  location: "",
  period: selectedProject.period,
  highlights: selectedProject.highlights,
})}
${awesomeEntry({
  title: paper.type,
  organization: paper.title,
  location: paper.venueShort,
  period: String(paper.year),
  highlights: [paper.summary, `DOI: ${paper.doi}`],
})}
\end{cventries}

\cvsection{Skills}
\begin{cvskills}
${allSkills}
\cvskill{Languages \& Interests}{${tex(`${data.languages[0]}; ${data.languages[2]}; ${data.interests.join("; ")}`)}}
\end{cvskills}
`;
}

function zhItems(items) {
  if (!items?.length) return "";
  const format = (item) => {
    const split = item.indexOf("：");
    return split > 0 && split <= 12
      ? `\\textbf{${tex(item.slice(0, split + 1))}}${tex(item.slice(split + 1))}`
      : tex(item);
  };
  return `\\begin{compactitems}\n${items.map((item) => `  \\item ${format(item)}`).join("\n")}\n\\end{compactitems}`;
}

function zhResumeContent() {
  const p = data.profile;
  const zh = data.zhResume;
  const education = zh.education
    .map(
      (entry) =>
        `\\educationentry{${tex(entry.institution)}}{${tex(entry.degree)}}{${tex(entry.period)}}{${tex(entry.details)}}`,
    )
    .join("\n");

  const entries = (items) =>
    items
      .map(
        (entry) =>
          `\\resumeentry{${tex(entry.title)}}{${tex(entry.meta)}}{${tex(entry.period)}}{${zhItems(entry.highlights)}}`,
      )
      .join("\n");

  return String.raw`\begin{minipage}[t]{\dimexpr\textwidth-2.65cm\relax}
\vspace{0pt}
{\fontsize{24}{27}\selectfont\bfseries ${tex(p.nameZh)}}\hspace{0.8em}{\color{ResumeMuted}\fontsize{12}{15}\selectfont ${tex(p.name)}}\par\vspace{0.30em}
{\color{ResumePurple}\bfseries ${tex(zh.headline)}}\par\vspace{0.28em}
{\color{ResumeMuted}\fontsize{9.4}{12}\selectfont 研究方向：${tex(zh.researchInterests)}}\par\vspace{0.32em}
{\fontsize{9.2}{12}\selectfont 电话：${tex(p.phone)}\quad 邮箱：\href{mailto:${p.email}}{${tex(p.email)}}}\par\vspace{0.24em}
{\fontsize{9.2}{12}\selectfont 主页：\href{https://${p.website}}{${tex(p.website)}}\quad GitHub：\href{https://github.com/${p.github}}{github.com/${tex(p.github)}}}
\end{minipage}\hfill
\begin{minipage}[t]{2.15cm}
\vspace{0pt}\raggedleft\includegraphics[width=2.08cm]{../assets/profile.jpg}
\end{minipage}\par\vspace{0.20em}

\cvsection{教育背景}
${education}
${zh.research?.length ? `\n\\cvsection{研究经历}\n${entries(zh.research)}\n` : ""}
\cvsection{实习经历}
${entries(zh.industry)}

\cvsection{精选项目}
${entries(zh.projects)}

\cvsection{荣誉奖励}
${zhItems(zh.honorsAndLeadership)}

\cvsection{专业技能}
${zhItems(zh.skills)}
`;
}

function bibContent() {
  return `${data.publications
    .map((publication) => {
      const authors = publication.authors.join(" and ");
      return `@inproceedings{${publication.key},
  author    = {${authors}},
  title     = {{${publication.title}}},
  booktitle = {${publication.venue}},
  year      = {${publication.year}},
${[
        publication.pages ? `  pages = {${publication.pages}}` : null,
        publication.doi ? `  doi = {${publication.doi}}` : null,
        publication.doi ? `  url = {https://doi.org/${publication.doi}}` : null,
        publication.status ? `  note = {${publication.status}}` : null,
      ].filter(Boolean).join(",\n")}
}`;
    })
    .join("\n\n")}\n`;
}

await Promise.all([
  writeFile(path.join(cvRoot, "generated", "academic-content.tex"), academicContent()),
  writeFile(path.join(cvRoot, "generated", "industry-content.tex"), industryContent()),
  writeFile(path.join(cvRoot, "generated", "industry-zh-content.tex"), zhResumeContent()),
  writeFile(path.join(cvRoot, "generated", "publications.bib"), bibContent()),
]);

console.log("Generated LaTeX content from cv/data.json");
