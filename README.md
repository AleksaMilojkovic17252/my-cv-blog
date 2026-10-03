# Aleksa Milojkovic — CV Website

My personal CV website, built to introduce myself and my work to prospective employers.

Built with [Astro](https://astro.build/) and deployed to [Cloudflare Workers](https://developers.cloudflare.com/workers/static-assets/) as a static site.

## Development

Requires Node 22 or newer.

```bash
npm install
npm run dev
```

The dev server runs at `http://localhost:4321`.

| Command           | What it does                                                           |
| :---------------- | :--------------------------------------------------------------------- |
| `npm run dev`     | Start the local dev server                                             |
| `npm run build`   | Build the site into `dist/`                                            |
| `npm run preview` | Build, then preview locally with Wrangler                              |
| `npm test`        | Check that the site builds and the expected pages are generated        |
| `npm run check`   | Build, typecheck, and do a Wrangler deploy dry run (this is run in CI) |
| `npm run deploy`  | Deploy to Cloudflare Workers                                           |
