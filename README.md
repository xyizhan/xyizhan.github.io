# Jiaxiang Liu — Academic Website

Personal academic website for Jiaxiang Liu, PhD student in Information
Systems at Tsinghua University.

The site is written in Next.js and exported as a static website. Every push to
the `main` branch is built and published automatically through GitHub Pages.

## Pages

- `/` — profile, research interests, selected publication, and updates
- `/research/` — research directions and complete publication information
- `/writing/` — future research notes and technical essays

## Add a blog post

Copy `content/posts/_template.md` to a new Markdown file such as
`content/posts/my-first-note.md`. Fill in the title, description, date, tags,
and article body, then set `published: true`. The writing archive and article
page are generated automatically on the next deployment.

## Local preview

```bash
npm install
npm run dev
```

## Publish

Push to `main`. The GitHub Actions workflow builds the static site and deploys
the `out` directory to GitHub Pages.
