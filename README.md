# Portfolio

My personal site: [Next.js](https://nextjs.org), React and TypeScript, exported as static files to GitHub Pages: <https://kashyapkathiriya.github.io>

## Add a project

1. Put screenshots in `src/images/<slug>/` (1440×900 works well).
2. Add an entry to `src/data/projects.ts`. The home page, `/projects/<slug>` and the sitemap follow from it.

`draft: true` hides an entry. Leave out `live` or `code` when there is nothing public to link.

Name, intro, about, skills and links are in `src/data/site.ts`. Jobs and education are in `src/data/experience.ts`.

## Run

```sh
npm install
npm run dev
```

`npm run typecheck` and `npm run build` check it. The build writes the static site to `out/`, and `npm run preview` serves it.

## Publish

Every push to `main` runs `.github/workflows/pages.yml`, which builds and deploys. One-time setup: repository **Settings → Pages → Build and deployment → Source: GitHub Actions**.
