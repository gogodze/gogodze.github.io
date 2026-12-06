# gogodze.dev

Davit Gogodze’s portfolio, built with React, TypeScript, and Vite and deployed to GitHub Pages.

```sh
npm ci
npm run dev
```

`npm run build` generates static HTML for the pages and project routes, along with the sitemap and `llms.txt`, in `dist/`. Use `npm run preview` to check that production build locally. Run `npm run lint` and `npm run typecheck` for source checks.

Portfolio content lives in `src/constants/portfolio.ts`, and page metadata and routes live in `src/site.ts`.
