# Portfolio

My personal site: [Next.js](https://nextjs.org), React and TypeScript, exported as static files to GitHub Pages: <https://kashyapkathiriya.github.io>

## Layout

| Path | What it is |
| --- | --- |
| `src/engine` | A small BM25F search engine with no imports from the site. Its interface is `index.ts`. |
| `src/data` | Projects, jobs and personal details. |
| `src/app`, `src/components` | The pages, which use the engine only through its interface. |
| `test` | Engine tests. |

## Add a project

1. Capture 2560×1600 screenshots named `<slug>-light.png` (and `-dark.png` if the app has a dark theme) and run `npm run shots -- <folder>`.
2. Add an entry to `src/data/projects.ts`. The home page, its page, the search and the sitemap follow from it.

Leave out `live` or `code` when there is nothing public to link. The résumé page lists the first five projects.

## Run

```sh
npm install
npm run dev
```

`npm test`, `npm run typecheck` and `npm run build` check it. The build writes the static site to `out/`, and `npm run preview` serves it.

## Publish

Every push to `main` runs `.github/workflows/pages.yml`, which builds and deploys.
