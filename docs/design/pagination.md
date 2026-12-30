# Pagination (Transactions page)

- **Node ID:** `105:426` (file `Fjg7uInsGKsi3HRmLkdAGJ`)
- **Link:** <https://www.figma.com/design/Fjg7uInsGKsi3HRmLkdAGJ/BankDash---Dashboard-UI-Kit---Admin-Template-Dashboard---Admin-Dashboard--Community-?node-id=105-426>
- **Fetched:** 2026-12-30, PL-7, `get_design_context` (with screenshot)

## Layout

Page coordinates at 1440px.

- Starts at y 957, 30px below the table card, and ends at the card's right edge (x ≈ 1400). 40px tall.
- Text x: Previous 1115, 1 at 1205, 2 at 1240, 3 at 1277, 4 at 1314, Next 1352.
- Active page: 40 × 40px at x 1189, radius 10px.
- Chevrons 6 × 12px at x 1102 (before Previous) and 1393 (after Next).

## Tokens

- `action` `#1814f3` (text, chevrons, active background), `white` (active number), `rounded-indicator` (10px).
- Type: `text-body` 15px Inter 500 (style "Button 2 Medium 15p").
- Full table in [tokens.md](tokens.md).

## Components

- **Pagination**. Built in PL-7: `src/components/Pagination.tsx`. The page numbers, Previous and Next move the highlight, but the rows stay the same because the static data is a single page. Changing the tab goes back to page 1. Previous is `aria-disabled` and grey (`nav-idle`) on page 1, and Next on the last page; in the design Previous is blue on page 1.
- Asset: `src/assets/transactions/chevron.svg`. Both chevrons are the same file, which points down and is rotated in CSS.

## PL-7 build notes (not from Figma)

- Page numbers are 35px wide (30px below 640px), so they sit up to about 4px from the design's positions.
- Below 640px the row is centred.
