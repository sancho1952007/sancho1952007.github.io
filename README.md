# Sancho Godinho

My personal website — a static single-page app built with React and Vite.

Check it out at: https://sancho.sg-app.com/

## Development

```bash
bun install
bun run dev      # Vite dev server at http://localhost:5173
```

## Build

```bash
bun run build    # typechecks, then emits a static SPA to ./dist
bun run preview  # serve the production build locally
```

The build output lives in `dist/` and is a fully static SPA.

## Deploying

`dist/` can be served by any static file server. Because this is a client-side
app, the host must rewrite unknown paths to `index.html` (the SPA fallback) so
deep links like `/project/s0` and `/resume` reach React Router.

- **Bun server (`server.js`)**: serves `dist/` with the SPA fallback built in —
  `PORT=3000 bun server.js`.
- **GitHub Pages**: the build also writes `dist/404.html` (a copy of
  `index.html`), which GitHub Pages serves for unknown routes, so deep links
  work there too.
- **Other hosts** (Netlify, Vercel, Cloudflare Pages, nginx): configure a
  catch-all rewrite to `/index.html`.

## Project layout

- `index.html` — Vite entry + static base `<head>` metadata.
- `src/main.tsx` — mounts the React app.
- `src/App.tsx` — routes and per-route document-head/JSON-LD management.
- `components/` — UI sections, modal, chat, navbar, etc.
- `lib/` — projects data, SEO/structured data, build info, head helpers.
- `public/` — static assets (fonts, project images, `llms.txt`, Markdown mirrors).
- `scripts/` — prebuild generation (build info, Markdown, sitemap).
