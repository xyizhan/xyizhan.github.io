# Jiaxiang Liu — Academic Website

Personal academic website for Jiaxiang Liu, PhD student in Information
Systems at Tsinghua University.

The site is written in Next.js and exported as a static website. Every push to
the `main` branch is built and published automatically through GitHub Pages.

## Pages

- `/` — academic profile with news, publications, education, and honors
- `/cv/` — responsive web CV rendered from `cv/data.json`, with an in-browser
  preview of the academic CV PDF
- `/publications/` — publication details and links
- `/blog/` — an index of future research notes and technical essays

## Update the CV

Edit `cv/data.json`; the website's `/cv/` page and homepage update from it.
To rebuild the PDF CVs locally (they are not published or committed):

```bash
npm run cv:build
```

To update the academic CV shown on the website (built without private
contact details), run `npm run cv:public` and commit
`public/cv/Jiaxiang_Liu_Academic_CV.pdf`.

Private contact details (phone) go in the git-ignored `cv/private.json`.
See `cv/README.md` for details.

## Add a blog post

Copy `content/posts/_template.md` to a new Markdown file such as
`content/posts/my-first-note.md`. Fill in the title, description, date, tags,
and article body, then set `published: true`. The blog index and article
page are generated automatically on the next deployment.

## Local preview

```bash
npm install
npm run dev
```

## Publish

Push to `main`. The GitHub Actions workflow builds the static site and deploys
the `out` directory to GitHub Pages.
