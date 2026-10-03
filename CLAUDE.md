# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

Personal portfolio site to showcase the owner to prospective employers (no blog for now): Astro 5 (TypeScript strict) deployed to Cloudflare Workers with static assets. Started from Cloudflare's `astro-blog-starter-template`, so some starter leftovers may remain (e.g. the unused `@astrojs/mdx` integration).

## Commands

- `npm run check` — the verification step: `astro build && tsc && wrangler deploy --dry-run`. Run before declaring work done. There is no linter; `tsc` here is the only type check (no `astro check`).
- `npm test` — build test only (`tests/build.test.mjs`): runs a full build (overwrites `dist/`), then checks `dist/index.html` exists. The site is UI-only, so don't add other kinds of tests unless asked. When adding a page, add it to the expected list.
- `npm run dev` — dev server on localhost:4321 (emulates Cloudflare bindings via wrangler `platformProxy`).
- `npm run cf-typegen` — regenerates `worker-configuration.d.ts`. It is generated and committed; never hand-edit it.
- Never run `npm run deploy` (`wrangler deploy`) unless explicitly asked.

## Conventions

- Node >=22, npm (not pnpm/yarn).
- Indent with tabs, double quotes, semicolons (enforced by Prettier, which a hook in `.claude/settings.json` runs after every Write/Edit).
- Work on feature branches and open PRs; don't commit directly to `main`.
- CI (`.github/workflows/ci.yml`) runs only `npm run check`.
- Pages in `src/pages/` wrap content in `src/layouts/Page.astro`.

## Content

- The site is one page (`/`). All CV content lives in `src/data/cv.ts`; section components in `src/components/` render it.
