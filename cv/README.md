# Jiaxiang Liu CV system

All CV source data, LaTeX templates, assets, generated sections, and PDF
outputs live in this directory.

## Outputs

- `output/Jiaxiang_Liu_Academic_CV.pdf` - complete academic CV, based on
  [Clean Academic CV](https://www.overleaf.com/latex/templates/clean-academic-cv-template/tjpjkzmvztwn)
- `output/Jiaxiang_Liu_Resume.pdf` - industry resume, using
  [Awesome-CV](https://github.com/posquit0/Awesome-CV)
- `output/Jiaxiang_Liu_Resume_ZH.pdf` - dense one-page Chinese industry resume
- `/cv/` on the website - responsive web CV rendered from the same data

The PDFs are built locally; `output/`, `generated/`, and `private.json` are
git-ignored. The only published PDF is the website copy of the academic CV,
built without private contact details by `npm run cv:public` into
`public/cv/Jiaxiang_Liu_Academic_CV.pdf`.

## Edit and build

Edit `data.json`, then run:

```bash
npm run cv:build
```

The generator reads `data.json` plus the optional, git-ignored `private.json`
(for contact details such as phone), updates `generated/`, compiles all three
LaTeX documents, and writes stable PDF filenames to `output/`.

Requirements: Node.js, a full TeX Live installation, `latexmk`, and `biber`.

## Structure

```text
cv/
  data.json                 single source of truth
  assets/profile.jpg        shared portrait
  academic/academic.tex     Clean Academic CV-based template
  industry/resume.tex       Awesome-CV resume
  industry-zh/resume.tex    dense Chinese one-page resume
  generated/                generated LaTeX sections and BibTeX
  output/                   final PDFs
  scripts/                  generation and build scripts
  vendor/awesome-cv/        pinned upstream class and license
```

## Chinese resume structure

The Chinese resume groups research conducted during internships under each employer.
Edit `zhResume` in `data.json` for Chinese content and `industry-zh/resume.tex`
for layout. `scripts/generate.mjs` regenerates the body and keeps an empty
research section hidden. The current one-page Chinese resume includes:

- Meituan: temporal uplift research; first-author paper accepted to AAAI 2027.
- Kuaishou: Feb 2025 - Jan 2026; CAMU/CAMUER; first-author SIGIR 2026 Industry paper.
- Du Xiaoman: causal uplift for outbound calling and an LLM multi-agent system.
- One selected recommender-system project, honors, and technical skills.

Meituan internship dates remain specified only as 2026, matching the existing
record; exact months have not been supplied. The AAAI paper is listed as accepted and forthcoming; its proceedings metadata
is not yet available. Its full author order was confirmed by Jiaxiang Liu on December 3, 2026.
