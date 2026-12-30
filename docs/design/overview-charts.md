# Overview chart cards

- **Node ID:** unknown (the frames were not read)
- **Source:** **measured by hand in Figma by the user** on 2026-12-30 for PL-6. **Not fetched via MCP** (0 Figma calls).

## Layout

| Card               | Size (px) | Position on the page                   |
| ------------------ | --------- | -------------------------------------- |
| Weekly Activity    | 730 × 322 | Row 2, left                            |
| Expense Statistics | 350 × 322 | Row 2, right                           |
| Balance History    | 635 × 276 | Row 3, right (next to Quick Transfer)  |

- Titles are assumed to sit 47px above the card, as in the other sections (**inferred**).
- The gap between rows is **inferred** at 23px: Quick Transfer's title (y 822) minus the end of row 1 (y 407), one title offset (47) and one chart card (322) leaves 46px, split evenly.

## Tokens

- `h-chart-tall` (322px), `h-chart-short` (276px), `gap-y-section-gap` (23px). See [tokens.md](tokens.md).

## Components

- **ChartPlaceholder**. Built in PL-6: `src/components/ChartPlaceholder.tsx`. Real charts come in Part 2: read the chart frames then for axes, colours and legends.
