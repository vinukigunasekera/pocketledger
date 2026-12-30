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

- **Ticket:** PL-5: Sidebar navigation
- **Prompt (verbatim):**

  ```text
  Read ticket PL-5 below. Plan only first, do not implement yet. Use the figma-to-component skill.

  Description: As a user, I can move between Overview, Transactions, Accounts, Investments, Credit Cards, Loans, Services and Settings from a sidebar.
  Acceptance criteria
  ☐ Sidebar and top bar match the design closely at 1440px.
  ☐ Each nav item routes to a page; pages other than Overview and Transactions show a “Coming
  soon” placeholder.
  ☐ The active nav item is highlighted, and keyboard navigation works.
  ☐ Below 768px the sidebar collapses behind a menu button.
  ☐ Built using your PL-4 skill; the PR shows the prompt you used.
  Frames:
  Sidebar: https://www.figma.com/design/Fjg7uInsGKsi3HRmLkdAGJ/BankDash---Dashboard-UI-Kit---Admin-Template-Dashboard---Admin-Dashboard--Community-?node-id=134-630&t=MhrWVLVkY976RLML-4
  Topbar: https://www.figma.com/design/Fjg7uInsGKsi3HRmLkdAGJ/BankDash---Dashboard-UI-Kit---Admin-Template-Dashboard---Admin-Dashboard--Community-?node-id=105-434&t=MhrWVLVkY976RLML-4
  Budget: 2 calls total (one per frame). Cache both in docs/design/ and log them
  ```

  Follow-ups: "yes, install it and take the screenshots" (Playwright visual check) and "Review your changes against the acceptance criteria of PL-5. List anything missing, risky, or that you're unsure about. Be critical."
- **Result:** Worked, with one budget overrun agreed in advance. The skill ran twice (Sidebar, TopBar). Deviation from the skill's order: both frames were fetched during planning, and the scope contracts were only written at build time (step 1 says before reading anything). The ticket's "2 calls" didn't include `create_session`, which the Figma MCP requires, so the user OK'd 3 calls (total 6). Both frames are cached (`sidebar.md`, `topbar.md`). Decisions asked during planning: PL-4 merged before branching; assets downloaded from Figma into `src/assets/` with `*.svg` (and binary files) excluded from `check:hex`; logo text stays "PocketLedger" (Inter 800 instead of Mont Heavy; later cut to 22px to fit). The nav icons are drawn as CSS masks filled with `currentColor`, so idle and active colours come from tokens and the SVGs stay unedited. New tokens: primary, nav-idle, outline, surface, placeholder, text-nav/title, sidebar/header sizes, radius-indicator. lint/build/format:check/check:hex pass. Visual check with Playwright (installed in a scratch folder, not the project) at 1440, 768 and 375px: positions match the Figma nodes to within 1px (sidebar 250, first item y 114, title x 290, search/settings/notifications/avatar x 890/1175/1255/1340). It caught two bugs that lint and build missed: the logo text was cut off (now 22px) and the focus ring didn't show (`outline-none` in Tailwind v4). All 8 routes, the active state, Tab/Enter, and the mobile drawer (Escape, overlay, link click, focus return) were tested.
- **Next time I'll change:** Count `create_session` in the ticket's Figma budget. Ask for the frame that contains a whole screen (e.g. the full Overview at 1440) when the layout around the components matters; the page background and content padding still aren't in any cached frame.

- **Ticket:** PL-6: Build the Overview page with static data
- **Prompt (verbatim, frame links shortened to node IDs):**

  ```text
  Read ticket PL-6 below. Plan only first. Use the figma-to-component skill.

  PL-6: Build the Overview page with static data.
  Acceptance criteria:
  - Card widgets, Recent Transactions and Quick Transfer are separate reusable components.
  - Data comes from a typed static file src/data/overview.ts, not hard-coded in JSX.
  - Chart areas show labelled placeholders sized like the design (charts come in Part 2).
  - Your plan splits the page into components before writing code.
  - You review your own work against these criteria and fix what you find.

  Frames: 126:99, 105:386, 126:98
  Note: The My Cards frame contains two credit cards with different styles. Build ONE reusable CreditCard component with a variant prop (e.g. "dark" | "light") instead of two separate components. Quick Transfer avatars are masked photos in the design. Use simple placeholder avatars (initials or a generic icon) from src/data/overview.ts, not external image URLs. Avoid hard coded values, put such values in src/data/overview.ts as typed data, not in JSX.
  Budget: 3 Figma calls total. Cache and log each one. Reuse existing components such as StatCard where possible.
  ```

  Answers during planning: no extra Figma calls; chart sizes and the page background (`#F5F7FA`) measured by hand by the user; chip and network logo drawn as simplified inline SVG; StatCard removed from Overview.
- **Result:** Worked, within budget: 3 Figma calls (create_session + 2 × get_design_context; total 9). My Cards came from the cache. The two frames were fetched during planning, so their summaries were held in the plan file and written to `docs/design/` as the first build step. StatCard isn't reused because no frame has a stat tile; the file stays. lint/build/format:check/check:hex pass. Playwright (scratch folder, not the project) at 1440, 1920, 1024, 768, 375 and 320px: at 1440 every section card matches its Figma or measured size and position to within 1px, nothing scrolls sideways, and all controls show a focus ring. The self-review found two visual bugs (see agent-mistakes.md). Known gaps: sample card holder/expiry/number values, stand-in chip and logo, inferred row gap, Send and next button are visual only, and the design's green amounts and muted text have low contrast.
- **Follow-up (before the commit):** "on narrow screens (around 375px) the two cards in My Cards stack vertically […] In the Figma mobile design they sit in a single horizontal row that scrolls sideways. […] Keep the 1440px layout exactly as it is, and make no Figma calls. Tell me the root cause and your planned fix first." Then: "go. Use my measurements from the Figma mobile frame instead of your estimates: card width 265px, card height 170px, gap 20px. […] If 265px is too narrow for the card number and logo, tell me what you'd adjust before changing anything."
- **Follow-up result:** Worked, 0 Figma calls. Root cause: the cards' grid had columns only from 1024px, so it fell back to one stacked column. Below 1024px it's now a swipeable row. The agent tested 265 × 170px with browser-only styles, found the contents didn't fit, stopped, and proposed six smaller values, which the user approved. They apply only below 640px, and `CreditCard` is still one component.
- **Follow-up 2 (before the commit):** "the scrollable My Cards row now shows a horizontal scrollbar at the bottom on narrow screens, but the Figma mobile design has no scrollbar. Please hide the scrollbar visually while keeping the row fully scrollable […] Don't remove the focus outline or the snap behaviour. […] Tell me your planned fix first." Then: "go. CSS-only fix, no vertical wheel handling."
- **Follow-up 2 result:** Worked, 0 Figma calls. Two classes on the card row hide the scrollbar below 1024px. Checked with scrollbars turned on in Playwright: touch swipe, sideways wheel/trackpad, Shift + wheel and Tab + arrow keys all scroll the row. A plain vertical wheel scrolls the page, as before (the user's choice).
- **Follow-up 3 (after the first three commits):** "Review your changes against the acceptance criteria of PL-6. […] Be critical." Then: "plan the laptop layout and accessible name fixes. […] Propose a lower breakpoint with a minimum width for the transactions column […] Give the My Cards scroll row a role and label so screen readers can identify it." Then: "go, cap the cards. Limit the credit cards to 350px in the 1024 to 1279px range, and keep everything else in your plan."
- **Follow-up 3 result:** Worked, 0 Figma calls, no new tokens or hex values. The first self-review missed both issues: columns started only at 1440px, so laptops got one stacked column, and the scrollable row had no accessible name. Columns now start at 1280px with a fixed 345px transactions column, cards are capped at 350px from 1024 to 1279px, and the row is a labelled group. The breakpoint, column width, 292px threshold and label wording are agent choices, not Figma values.
- **Next time I'll change:** Name the laptop widths to support in the ticket. Put the mobile frame, or its measurements, in the ticket. Save every visible text value when caching a frame: the My Cards summary had only the balance. Include the chart frames, or their sizes, in the ticket.

- **Ticket:** PL-5a (PL-5 bug fix): Mobile menu reopens after a resize
- **Prompt (verbatim):**

  ```text
  Bug in the app shell (PL-5): the mobile menu reopens by itself after the window is resized.

  Steps to reproduce:
  1. Open the app at 375px wide and open the menu.
  2. Without closing it, widen the window to 1024px (or rotate a tablet to landscape).
  3. Narrow the window back to 375px.

  Actual: the drawer and overlay come back open without any click.
  Expected: the menu stays closed until the menu button is selected again. This breaks the PL-5 criterion "Below 768px the sidebar collapses behind a menu button".

  Read CLAUDE.md first. Find the root cause and describe your planned fix and which files you'd change before changing anything. Don't change anything until I say go. Don't use Figma and make no Figma calls. Don't add new hex values or tokens. Also check whether the same stale state affects focus, the Escape key or page scrolling being locked while the drawer is open, and tell me what you find.

  When I say go: add this to docs/agent-mistakes.md and docs/prompt-log.md, and don't commit yet.
  ```

- **Result:** Worked, 0 Figma calls, no new tokens or hex values. Root cause: `menuOpen` stayed `true` at desktop width, where the drawer was only hidden. One added line in `src/App.tsx` resets it. The stale state also moved focus into the reopened drawer (fixed), and Escape couldn't clear it at desktop width (now nothing to clear). There is no scroll lock, so nothing could get stuck. Playwright (scratch folder, not the project) reproduced the bug before the fix; after it, the menu stays closed for 375 → 1024 → 375, 767 → 768 → 767 and a 600×960 rotation, and one click opens it again. Escape, overlay and link click still close it. lint/build/format:check/check:hex pass. Known gaps, not fixed: the page scrolls behind the open drawer, Tab can reach the top bar behind the overlay, and focus on a sidebar link is lost when the window narrows.
- **Next time I'll change:** Ask for a resize test with the menu open in tickets that have a mobile menu, not only checks at fixed widths.
- **Ticket:** PL-7: Build the Transactions page
- **Prompt (verbatim, frame links shortened to node IDs):**

  ```text
  Read ticket PL-7 below. Plan only first. Use the figma-to-component skill.

  PL-7: Build the Transactions page.
  Acceptance criteria:
  - Table columns and styling match the design; amounts are coloured by sign.
  - Tabs (All, Income, Expense) filter the static data; pagination UI is present (it can be static).
  - On mobile, the table either scrolls horizontally or becomes a card list.
  - Reuses existing components and tokens, with no duplicated styles.

  Frames: Table: 150:516. Pagination: 105:426.
  Budget: 2 Figma calls total. Cache and log them. Tell me what existing components you'll reuse. For mobile, give pros and cons of horizontal scroll vs card list and recommend one.
  ```

  Answers during planning: card list on mobile; amounts reuse `success` / `danger`. Changes the user asked for before "go": use the user's own tab measurements (0 calls); check existing tokens before adding `navy`, and justify it; keep SVG hex values out, with `currentColor` where possible; take before screenshots of Overview at 375 and 1440px.
- **Result:** Worked, within budget: 2 Figma calls (total 11). Skipping `create_session` works, so the earlier notes that call it required are wrong. One new token (`navy`). lint/build/format:check/check:hex pass. Playwright (scratch folder) at 1440, 1366, 1280, 1279, 1024, 768, 640, 375 and 320px: nothing scrolls sideways, and at 1440px the card (1110 × 397), columns, rows and Download buttons have the design's sizes. The tabs show 5 / 2 / 3 rows by mouse and keyboard. Overview had 0 changed pixels at 375 and 1440px after the refactor (shared `Amount` and `focusRing`, size prop on `NavIcon`). Known gaps: tab spacing is inferred, the card list isn't from a mobile frame, pagination and Download are visual only, and the green amounts have low contrast.
- **Follow-up (before the commit):** "Review your changes against the acceptance criteria of PL-7. List anything missing, risky, or that you're unsure about. Be critical." Then: "Yes, fix 1 to 3: long descriptions wrap, SectionHeader imports the shared focusRing, and high-contrast (forced-colors) styles for the tabs, arrows, chevrons and current-page marker. […] Fix 6 if it's a small change in the top bar title. […] Fix 5 in one simple way: Previous looks and acts disabled on page 1 […] and Download says it's not available yet. Leave 4 and 7 as known gaps. Do the NavIcon rename as its own separate step […]"
- **Follow-up result:** Worked, 0 Figma calls. The review found what the first checks had missed: the long-description overflow, the high-contrast problems, and a wrong claim that the focus ring was "in one file". It also recorded that the agent had tried to start coding before "go" (see agent-mistakes.md). All were fixed, plus the page title that was cut off at 1024px: the search box now narrows first. Five system-colour tokens were added for high-contrast mode, with no hex values. The rename to `IconMask` is a separate step. Known gaps left on purpose: the low contrast of the design's amount and tab colours, and small touch targets (tabs 31px tall, page numbers 30px wide on phones).
- **Follow-up 2 (before the commit):** "Before committing, implement the clickable pagination: page numbers move the highlight and aria-current="page", Previous and Next are disabled (aria-disabled) only at the ends, the page resets to 1 when the tab changes, and the rows stay unchanged. Real <button> elements, keyboard access and the focus ring kept, forced-colors styling kept. […] Then make two commits […]"
- **Follow-up 2 result:** Worked, 0 Figma calls, no new tokens. The current page is state in `Transactions.tsx`, and `Pagination` reports clicks through `onPageChange`. The page count (4) is still the design's number, not worked out from the data. Playwright checks at 1440, 1280, 1024 and 375px pass, and Overview still has 0 changed pixels.
- **Next time I'll change:** Check that the frames cover everything in the acceptance criteria; the tabs were in neither. Include the mobile frame if there is one.
