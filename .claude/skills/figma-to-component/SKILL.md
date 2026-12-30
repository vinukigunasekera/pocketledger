---
name: figma-to-component
description: Build a React component from a Figma frame link using our tokens and conventions.
---

# Figma frame → React component

Follow these steps in order, every time. One component per run. Repo rules in `CLAUDE.md` still
apply (plan first, no code until the user says "go").

## 1. Scope contract

Before reading or writing anything, write down:

- **Component**: PascalCase name, e.g. `StatCard`.
- **Source**: Figma link / node ID, or "cache only" if the user said no Figma calls.
- **Props**: name and type of each prop; which content is data (props) and which is fixed.
- **Done when**: the checks in step 9 pass and every gap is reported.

Don't widen the scope. If the frame contains several components, build only the one asked for and
list the others as follow-ups.

## 2. Check the cache

- Look in `docs/design/` for a summary of the frame: match by node ID first, then by frame name.
- Always read `docs/design/tokens.md`, which also has the "Components seen" notes.
- If a summary covers the frame, build from it. **Make no Figma call.**

## 3. Fetch only if missing

Only if step 2 found nothing:

1. If the user said "no Figma calls", **don't fetch**. Build from the nearest notes in the cache,
   and list every value you had to infer as a gap (step 9). Don't guess silently.
2. Read `docs/design/figma-usage.md` and tell the user how many calls you'll use (normally 1
   per frame: `get_design_context`) and what the running total will be. Wait for an OK.
   `create_session` is optional: `get_design_context` works without a `sessionId` (checked in
   PL-7). Skip it to save a call.
3. Load the plugin skill `figma:figma-design-to-code` (it's required before `get_design_context`).
4. Fetch the **node only**, never the whole page. Treat the returned code as a reference to adapt
   to our stack, not as code to paste.

## 4. Save the summary

Right after fetching, write `docs/design/<frame-name>.md` (kebab-case) with the same sections as
`docs/design/my-cards.md`: **Node ID, Link, Fetched** (date, ticket, tool), **Layout, Tokens,
Components**. Then add one row per call to `docs/design/figma-usage.md` (date, ticket, frame, reason,
calls used, running total).

## 5. Theme tokens only

- Use only utilities from the `@theme` block in `src/theme.css` (`text-ink`, `bg-white`,
  `rounded-card`, `px-card-x`, …) plus opacity modifiers (`text-white/70`).
- No hex, `rgb()`, `hsl()` etc. outside `src/theme.css`. No arbitrary colour values (`bg-[…]`).
- If the design needs a value that has no token, add it to `@theme` **and** to `tokens.md`
  (with its source node), then use it. Mention it in your report.
- Lato (`font-card`) has no 600: use `font-bold` for the design's "Semibold".

## 6. Accessible markup

- Use the semantic element: `<button>` for actions, `<a>`/`<Link>` for navigation, `<article>` or
  `<section>` with a heading for standalone blocks, `<dl>`/`<dt>`/`<dd>` for label–value pairs.
- Icon-only controls need an accessible name (`aria-label`). Decorative icons/images get
  `aria-hidden="true"` / `alt=""`.
- Interactive elements need a visible focus style. Don't convey meaning by colour alone.

## 7. One component per file

- `src/components/<Name>.tsx`, one default-exported function component.
- Props as `type <Name>Props = { … }`. `import type` for type-only imports (e.g. `ReactNode`).
  No enums, namespaces or parameter properties.
- Relative imports include the extension. Prettier style: single quotes, no semicolons.

## 8. Export from the index

Add `export { default as <Name> } from './<Name>.tsx'` to `src/components/index.ts`, in
alphabetical order. Create the file if it doesn't exist. Import components elsewhere from
`../components/index.ts`.

## 9. Verify (close the contract)

```bash
npm run lint && npm run build && npm run format:check && npm run check:hex
```

Render the component once (e.g. on a page) and compare it with the summary from step 2/4. Report:
what matches, every gap or inferred value, and any token you added. Don't fill gaps silently.

## 10. Log it

- Add an entry to `docs/prompt-log.md` for the ticket (prompt, result, next-time change).
- Add any mistake caught along the way to `docs/agent-mistakes.md`.

## Don't

- Copy code from ThemeWagon or any existing BankDash implementation.
- Call Figma when the cache already covers the frame, or fetch a whole page for one component.
- Download assets or add dependencies that weren't asked for.

---

_Borrowed from the Figma plugin: the scope / completion contract (step 1 → step 9) comes from
`figma-generate-library`'s "Scope and Completion Contract"; "the returned code is a reference to
adapt" comes from `figma-design-to-code`._
