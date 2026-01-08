# Repository Guidelines

## Project Structure & Module Organization
- Entry points: `index.tsx` bootstraps React; `App.tsx` hosts top-level layout and routes/state.
- UI modules: `components/` holds reusable React components; `constants.ts` and `types.ts` share config and typings.
- Data/services: `data/` for static content; `services/` for API helpers (e.g., Gemini client). `metadata.json` stores app metadata.
- Build tooling: `vite.config.ts` (React + TypeScript), `tsconfig.json` for compiler options, `index.html` for the Vite mount.

## Build, Test, and Development Commands
- `npm install` — install dependencies.
- `npm run dev` — start Vite dev server on port 3000 (default host 0.0.0.0).
- `npm run build` — production build to `dist/`; supports `--base=/your/path/` for GitHub Pages.
- `npm run preview` — serve the built assets from `dist/`.

## Coding Style & Naming Conventions
- Language: TypeScript + React; prefer functional components and hooks.
- Formatting: use 2-space indentation; keep imports ordered (libs, aliases, relative). Add brief comments only for non-obvious logic.
- Naming: components in `PascalCase`, hooks in `camelCase` with `use` prefix, constants in `SCREAMING_SNAKE_CASE`, TypeScript types/interfaces in `PascalCase`.
- Paths: use the `@` alias for project root (configured in `vite.config.ts`).

## Testing Guidelines
- No test suite is present yet; for additions, use a lightweight runner like Vitest or React Testing Library.
- Place tests alongside modules with `.test.ts`/`.test.tsx` names; aim to cover critical rendering and service behaviors.

## Commit & Pull Request Guidelines
- Commits: keep them focused; use present-tense summaries (e.g., `Add card grid data loader`), and include context if touching build/deploy.
- Pull requests: describe the change, impact, and how to verify (commands, screenshots for UI). Link issues if tracked; note env needs (e.g., `GEMINI_API_KEY`).

## Security & Configuration Tips
- Secrets: never commit API keys; for local dev, supply `GEMINI_API_KEY` in your shell or `.env` (not tracked). GitHub Pages workflow injects build base path via `BASE_PATH`.
- Env usage: Vite exposes `GEMINI_API_KEY` through `process.env` definitions in `vite.config.ts`; avoid referencing it client-side unless required.***
