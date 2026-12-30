# Recent Transaction (Overview page section)

- **Node ID:** `126:98` (file `Fjg7uInsGKsi3HRmLkdAGJ`)
- **Link:** <https://www.figma.com/design/Fjg7uInsGKsi3HRmLkdAGJ/BankDash---Dashboard-UI-Kit---Admin-Template-Dashboard---Admin-Dashboard--Community-?node-id=126-98>
- **Fetched:** 2026-12-30, PL-6, `get_design_context` (with screenshot)

## Layout

- Title at x 1050, y 125. Card 350 × 235px at x 1050, y 172 (47px below the title's top edge). White, radius 25px, **no border or shadow**: it stands out only against the grey page.
- Three rows, each 55px high on a 65px pitch (10px gap). Card padding 25px, except 24px on the right.
- Row: 55px round disc with a centred 28px icon box, 17px gap, then name over date (26px between their top edges). The amount is right-aligned and vertically centred.
- Rows: "Deposit from my Card", 28 January 2021, -$850 · "Deposit Paypal", 25 January 2021, +$2,500 · "Jemi Wilson", 21 January 2021, +$5,400.

## Tokens

- Colours: `strong` `#232323` (name), `muted` (date), `success` `#41d4a8` (money in), `danger` `#ff4b4a` (money out), `ink` (title).
- Type: name and amount `text-item` 16px Inter 500; date `text-body` 15px Inter 400; title `text-heading`.
- Full table in [tokens.md](tokens.md).

## Components

- **RecentTransactions**. Built in PL-6: `src/components/RecentTransactions.tsx`.
- Assets downloaded to `src/assets/overview/` (PL-6): a disc and an icon per row (`disc-*.svg`, `icon-*.svg`). Icon insets inside the 28px box: card `25.78% 10.94% 12.11%`, PayPal `9.37% 10.28% 9.37% 17.4%`, transfer `6.06%`.

## PL-6 build notes (not from Figma)

- The heading reads "Recent Transactions", as in the ticket. Figma says "Recent Transaction".
