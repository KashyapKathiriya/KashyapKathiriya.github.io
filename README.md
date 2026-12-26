# Portfolio

My personal site: [Next.js](https://nextjs.org), React and TypeScript, statically rendered.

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

`npm run typecheck` and `npm run build` check it. It deploys to Vercel with no settings or environment variables.
