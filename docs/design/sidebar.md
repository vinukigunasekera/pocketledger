# Sidebar Menu

- **Node ID:** `134:630` (file `Fjg7uInsGKsi3HRmLkdAGJ`)
- **Link:** <https://www.figma.com/design/Fjg7uInsGKsi3HRmLkdAGJ/BankDash---Dashboard-UI-Kit---Admin-Template-Dashboard---Admin-Dashboard--Community-?node-id=134-630>
- **Fetched:** 2026-12-09, PL-5, `get_design_context` (with screenshot)

## Layout

- Column 250px wide, white, 1px right border `#e6eff5` (node 78:698) running the full frame height (1184px).
- The logo isn't in this frame: it lives in the Header frame (`105:434`, see [topbar.md](topbar.md)) and sits above the nav, inside the 100px header band.
- Nav items: the first item's active bar starts at y 114 (14px below the 100px header line). Each item is 60px tall on a 64px pitch (4px gap).
- Inside an item: 25px icon at x ≈ 43–44, label at x 95 (26px icon → label gap), both vertically centred.
- Active item (Dashboard, node 78:424): icon + label `#2d60ff`, plus a 6 × 60px bar at x 0 with only the right corners rounded (10px).
- Inactive items: icon + label `#b1b1b1`.
- Design order: Dashboard, Transactions, Accounts, Investments, Credit Cards, Loans, Services, My Privileges, Setting.

## Tokens

- Colours: `primary` `#2d60ff` (Figma style "Primary 3"), `nav-idle` `#b1b1b1`, `outline` `#e6eff5`.
- Type: `text-nav` 18px, Inter Medium 500, line-height normal (Figma style "Heading three medium 18p").
- Size: `w-sidebar` 250px; radius `rounded-r-indicator` 10px.
- Full table in [tokens.md](tokens.md).

## Components

- **Sidebar** / nav item with an active state. Built in PL-5: `src/components/Sidebar.tsx`.
- Icons (single-colour SVGs, all `#b1b1b1` except home, which is `#2d60ff` because it's the active one): home (78:425), transfer (78:393), user (78:414), economic-investment (78:382), credit-card (78:376), loan (78:401), service (78:355, 6 separate pieces), econometrics (78:417, My Privileges), settings solid (78:374).
- Assets downloaded to `src/assets/sidebar/` (PL-5). My Privileges' icon was **not** downloaded (the item isn't in the ticket).
