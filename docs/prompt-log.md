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
