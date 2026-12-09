# My Cards (Overview page section)

- **Node ID:** `126:99` (file `Fjg7uInsGKsi3HRmLkdAGJ`)
- **Link:** <https://www.figma.com/design/Fjg7uInsGKsi3HRmLkdAGJ/BankDash---Dashboard-UI-Kit---Admin-Template-Dashboard---Admin-Dashboard--Community-?node-id=126-99>
- **Fetched:** 2026-12-07, PL-3, `get_design_context`

## Layout

- Section header row: "My Cards" title on the left (x 290), "See All" link right-aligned (ends x 1013). The cards start 47px below the title's top edge.
- Two cards side by side, each 350 × 235px, 30px apart (x 290 and x 670). Total width ≈730px.
- Each card has a 70px footer strip at the bottom with the masked card number and the network logo.
- Inner padding: 26px horizontal, 24px top. The label-value pairs sit at y+91 (CARD HOLDER, VALID THRU), and the second column starts at +157px.

## Tokens

Full list in [tokens.md](tokens.md). Used here: `ink`, `muted`, `divider`, `white`, `card-from`/`card-to`; `font-sans` (Inter), `font-card` (Lato); `text-caption/body/link/amount/heading`; `rounded-card`; `card-x/card-y/card-gap` spacing.

## Components

- **CreditCard** (blue gradient variant + white bordered variant): see the notes in tokens.md.
- **SectionHeader** (title + "See All" link).
- Assets: chip image (PNG, 2 colourways) and card-network logo (SVG, 2 colourways). Not downloaded yet.
