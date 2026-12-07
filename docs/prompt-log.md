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
