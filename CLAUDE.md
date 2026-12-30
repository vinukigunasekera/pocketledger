# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

PocketLedger is a personal finance dashboard SPA. Early stage: the app shell and the Overview page (static data, chart placeholders) exist; other pages are placeholders.

## Rules

- **Plan first.** Do not write or edit code until the user says "go".
- **Never copy code from ThemeWagon or any existing BankDash implementation.** Build only from the Figma design and this codebase.
- **Check `docs/design/` before calling Figma.** Fetch only if the frame has no summary there; after fetching, save one to `docs/design/<frame-name>.md` (kebab-case) with layout, tokens, components, and node ID.
- **Log every Figma call** in `docs/design/figma-usage.md` (date, ticket, frame, reason, calls used, running total). Budget: ~10 of 20 calls/month.
- Do not overwrite `README.md` or files under `docs/` when scaffolding.

## Stack

- Vite 8, React 19, TypeScript `~6.0.3` (pinned: typescript-eslint does not support TS 7)
- Tailwind CSS v4 via `@tailwindcss/vite`; no `tailwind.config.js`. Design tokens live in the `@theme` block in `src/theme.css` (default colour palette wiped; documented in `docs/design/tokens.md`). **No hex/rgb values anywhere else**: use token utilities and opacity modifiers (`text-white/70`). Exception: SVG files downloaded from Figma into `src/assets/` keep their fills (left unedited).
- Fonts self-hosted via Fontsource: Inter (`font-sans`, variable) and Lato (`font-card`, 400/700; Lato has no 600, so use `font-bold`)
- React Router v7 data router (`createBrowserRouter`), imported from `react-router`, not `react-router-dom`
- ESLint flat config + Prettier (`eslint-config-prettier` must stay last in `eslint.config.js`)

## Folder structure

```
src/main.tsx      route definitions; App is the root layout route
src/App.tsx       layout: header/nav + <Outlet />
src/pages/        one component per route; register new pages as children in main.tsx
src/components/   shared UI, exported from index.ts
src/data/         typed static page data (no hard-coded values in JSX)
src/format.ts     currency and date formatting
src/index.css     Tailwind entry: imports tailwindcss, theme.css, fonts
src/theme.css     design tokens (@theme), the only file with hex values
public/           static assets
docs/             prompt-log.md, agent-mistakes.md
docs/design/      Figma frame summaries + figma-usage.md
.github/          PR template
```

## Naming conventions

- Components: PascalCase `.tsx` files, one default-exported component per file.
- Relative imports include the extension (`./pages/Home.tsx`).
- Use `import type` for type-only imports (`verbatimModuleSyntax`); no enums, namespaces, or parameter properties (`erasableSyntaxOnly`).
- Prettier: single quotes, no semicolons, trailing commas.
- Tickets are `PL-N`; branches are `feature/PL-N-short-slug`.

## Commands

```bash
npm run dev           # Vite dev server
npm run lint          # ESLint
npm run build         # tsc -b type-check, then vite build -> dist/
npm run format:check  # Prettier check (npm run format to fix)
npm run check:hex     # fails on hex/rgb()/hsl()/oklch() etc. in src/ or index.html outside src/theme.css, *.svg and binary files
```

No test runner yet: `lint`, `build`, `format:check`, and `check:hex` must pass before a PR.

## Workflow

- PRs follow `.github/pull_request_template.md`: ticket, agent plan (pasted before code), prompts, acceptance criteria, manual fixes, agent mistakes caught, Figma calls used.
- Add one entry per ticket to `docs/prompt-log.md`; log caught agent mistakes in `docs/agent-mistakes.md`.
