# konradhe14.github.io

Personal profile/portfolio page — a LinkedIn-style page with work experience, education,
skills, and projects. Built with Next.js (static export) and a Three.js hero animation,
deployed automatically to GitHub Pages on every push to `main`.

Live at: https://konradhe14.github.io

## Editing your content

All of the page's content lives in one file: [`src/data/profile.ts`](./src/data/profile.ts).
Update the placeholder values there (marked with `TODO`) — name, headline, about text,
experience, education, skills, projects, certifications, and languages — and the whole
site updates automatically. No other files need to change for a content update.

## Development

```bash
npm install
npm run dev
```

Open http://localhost:3000 to view it locally.

## Build

```bash
npm run build
```

Static output is generated in `./out` (configured via `output: "export"` in `next.config.ts`).

## Deployment

Pushing to `main` triggers `.github/workflows/deploy.yml`, which builds the static site and
publishes it to GitHub Pages. In the repo settings, under **Pages**, the source must be set to
**GitHub Actions** (one-time setup).
