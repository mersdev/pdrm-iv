# pdrm-iv

Modern React + TypeScript single-page app built with Vite. This README covers setup, development, environment variables, testing guidance, and GitHub Pages deployment.

## Stack
- React 19 with functional components/hooks.
- TypeScript with Vite bundling and React plugin.
- Alias `@` points to the project root (see `vite.config.ts`).

## Prerequisites
- Node.js 20+ recommended (workflow uses Node 22).
- npm (bundled with Node). No global CLIs required.

## Getting Started
```bash
npm install          # install dependencies
npm run dev          # start Vite dev server (http://localhost:3000)
```
Hot reload is enabled. The dev server binds to `0.0.0.0` so you can test from other devices on the network.

## Scripts
- `npm run dev` — start local development server.
- `npm run build` — production build to `dist/` (use `npm run build -- --base=/repo-name/` for GitHub Pages project sites).
- `npm run preview` — serve the built assets from `dist/`.

## Project Structure
- `index.tsx` — app entry; mounts React.
- `App.tsx` — top-level layout/composition.
- `components/` — reusable UI pieces.
- `constants.ts`, `types.ts` — shared config and typings.
- `data/` — static data payloads.
- `services/` — API helpers (e.g., Gemini client).
- `vite.config.ts` — Vite + React plugin, env bindings, alias config.

## Environment Variables
- `GEMINI_API_KEY` — used via `process.env` definitions in `vite.config.ts`. For local dev, create `.env` (not committed) with `GEMINI_API_KEY=your_key`.
- Avoid logging or shipping secrets to the client; prefer server-side proxies for sensitive calls.

## Testing Guidance
- No tests yet. Suggested stack: Vitest + React Testing Library.
- Co-locate tests next to files using `.test.ts`/`.test.tsx`.
- Cover: component rendering paths, service functions, and error states.

## Deployment (GitHub Pages)
- Workflow: `.github/workflows/gh-pages.yml` builds and deploys using `actions/deploy-pages@v4`.
- Project site: keep `BASE_PATH="/<repo>/"` (default). User/org site: change to `"/"` in the workflow or pass `--base=/`.
- First successful run configures Pages automatically; ensure repository Pages setting is “GitHub Actions.”

## Contributing
- Keep commits focused with present-tense summaries (e.g., `Add search filter to listings`).
- For PRs: describe the change, how to verify (commands/screenshots), and note env needs like `GEMINI_API_KEY`.
