# Prompt Log

Template for each entry:
- **Ticket:**
- **Prompt:**
- **Result:** (worked / partly / failed, and what happened)
- **Next time I'll change:**

---

- **Ticket:** PL-1: Set up repo, agent and Figma MCP
- **Prompt:** Read PL-1, plan only first; scaffold Vite + React + TS + Tailwind + React Router + ESLint + Prettier without overwriting README.md/docs; suggest stack alternatives with trade-offs.
- **Result:** Worked. Plan approved, then scaffolded. Two deviations: current Vite template ships oxlint (swapped to ESLint as requested), and TypeScript 7 isn't supported by typescript-eslint (pinned to ~6.0.3). lint/build/format:check pass, dev server serves `/`. Figma whoami OK (1 call).
- **Next time I'll change:** Mention pinned tool versions in the ticket, since template defaults change.

- **Ticket:** PL-2: Agent writes the project context file
- **Prompt:** Read PL-2, plan only first; after approval, edit CLAUDE.md to cover stack, folder structure, naming conventions, commands (dev, lint, build) and rules (never copy code from any existing BankDash implementation; check docs/design/ before calling Figma and save a summary after fetching; log every Figma call; plan first, no code until "go"). Keep it under 80 lines.
- **Result:** Worked. Started from the `/init` draft of CLAUDE.md, planned the restructure, then applied it after "go". Final file is 58 lines and passes `format:check`. Rules section placed first. Three judgment calls flagged in the plan and accepted: the ticket said "ThemeWagon" but the prompt said "BankDash", so both are named in one rule; Figma summaries go in `docs/design/<frame-name>.md` (kebab-case); `src/components/` listed as the future home for shared UI even though it doesn't exist yet. No Figma calls.
- **Next time I'll change:** Being more specific and using the same wordings in the ticket and prompt to avoid confusion.

- **Ticket:** PL-3: Extract design tokens into the Tailwind theme
- **Prompt:** Read PL-3, plan only first; max 2 Figma calls on node 126-99; save everything learned (colours, type scale, spacing, radii, fonts, button/card notes) to docs/design/tokens.md with the node link; log the calls; explain how Tailwind v4 handles theme tokens.
- **Result:** Worked. Plan approved, then "go". 2 Figma calls (create_session + get_design_context). Node 126:99 is only the "My Cards" section, not the full Overview page, so there's no page background, button blue or shadows yet (listed as gaps in tokens.md). Tokens are in `src/theme.css` (`@theme`, default palette wiped). Inter + Lato are self-hosted via Fontsource. Lato has no 600 weight, so the design's "Semibold" maps to 700. Hex grep matches only theme.css. lint/build/format:check pass.
- **Next time I'll change:** Pick a node that covers the whole page, or the style guide page, if the goal is a full token set. A section frame only shows the tokens it happens to use.

- **Ticket:** PL-4: Figma-to-component skill
- **Prompt:** Read PL-4, plan only first; draft `.claude/skills/figma-to-component/SKILL.md` with the given frontmatter (check docs/design/ cache, fetch only if missing, save summary, tokens only, accessible markup, one component per file, export from an index); test it on a small component; note one idea borrowed from the Figma plugin's skills. For the test: "build a small StatCard using only the tokens and notes in docs/design/. Do not call Figma".
- **Result:** Worked. The skill has 10 steps. The StatCard test followed it: the scope was written down, there was no stat-card summary in the cache, the "no Figma calls" branch built from the white credit card's notes in tokens.md and recorded the inferred values (size, gaps, icon slot) as gaps in tokens.md, it uses existing tokens only, the markup is `<article>` + `<dl>`, and it's exported from `src/components/index.ts`. lint/build/format:check/check:hex pass. 0 Figma calls. The test only covered the cache path, so the fetch → save-summary steps haven't run yet. The agent first put `<dd>` before `<dt>` (logged in agent-mistakes.md).
- **Borrowed idea:** The scope / completion contract from the plugin's `figma-generate-library` skill ("Scope and Completion Contract": record deliverables and acceptance checks before the first change). It's step 1 of our skill, and step 9 closes it. Also from `figma-design-to-code`: Figma's generated code is a reference to adapt, not code to paste.
- **Next time I'll change:** Test the skill on a component that has a real cached or fetched frame, so the fetch and save-summary steps get used and the output can be checked against the design. Also ask for a screenshot-based visual check.
