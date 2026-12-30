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

- **CreditCard** (blue gradient variant + white bordered variant): see the notes in tokens.md. Built in PL-6 as one component with `variant: 'dark' | 'light'`: `src/components/CreditCard.tsx`.
- **SectionHeader** (title + "See All" link). Built in PL-6: `src/components/SectionHeader.tsx`.
- Original assets: chip image (PNG, 2 colourways) and card-network logo (SVG, 2 colourways). **Never downloaded.**

## Mobile (below 640px)

**Measured by hand in the Figma mobile frame by the user** on 2026-12-30 for PL-6. **0 Figma calls** (not fetched via MCP; node ID unknown).

- Cards sit in one horizontal row that scrolls sideways. The first is almost fully visible and the second peeks in from the right edge.
- Card 265 × 170px, 20px gap.

**Chosen by the agent to make 265 × 170px work, not Figma measurements.** The desktop contents need about 292 × 209px. `CreditCard` applies these as `max-sm:` styles only:

| Part                   | From 640px | Below 640px        |
| ---------------------- | ---------- | ------------------ |
| Card number text       | 22px       | 17px (`text-link`) |
| Side padding           | 26px       | 20px               |
| Top padding            | 24px       | 18px               |
| Balance row height     | 67px       | 53px               |
| "Card holder" column   | 157px      | 135px              |
| Bottom strip height    | 70px       | 50px               |

From 640 to 1023px the row also scrolls, with the desktop card (350 × 235px, 30px gap). That range is **not from Figma** either. From 1024px the cards are a two-column grid.

## PL-6 build notes (not from Figma)

- The chip (`CardChip.tsx`) and network logo (`CardNetworkLogo.tsx`) are **simplified stand-ins** drawn as inline SVG in `currentColor`, **not the original assets**. The user chose this to avoid another Figma call.
- Only the "$5,756" balance was recorded above. Card holder, expiry and card numbers in `src/data/overview.ts` are made-up sample values, and so is the second card's balance (same figure reused).
- "See All" ends at the card edge (x 1020). In Figma it ends at x 1013.
