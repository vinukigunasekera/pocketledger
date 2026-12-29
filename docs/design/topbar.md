# Header (top bar)

- **Node ID:** `105:434` (file `Fjg7uInsGKsi3HRmLkdAGJ`)
- **Link:** <https://www.figma.com/design/Fjg7uInsGKsi3HRmLkdAGJ/BankDash---Dashboard-UI-Kit---Admin-Template-Dashboard---Admin-Dashboard--Community-?node-id=105-434>
- **Fetched:** 2026-12-09, PL-5, `get_design_context` (with screenshot)

## Layout

- 1440 × 100px, white. 1px bottom border `#e6eff5` from x 250 to the right edge (node 78:597), so it doesn't cross the sidebar.
- Logo (node 105:459): 36px icon (PNG) at x 38, y 31; "BankDash." text at x 83 (9px gap), 25px, `#343c6a`, font "Mont Heavy DEMO".
- Page title "Overview" (105:452): x 290 (sidebar 250 + 40), Inter SemiBold 28px `#343c6a`, vertically centred.
- Right cluster, all vertically centred in the 100px band:
  - Search pill (105:453): x 890, 255 × 50, `#f5f7fa`, radius 40. 20px magnifier (`#718ebf`) at +25; placeholder "Search for something" at +60, Inter Regular 15px `#8ba3cb`.
  - Settings button (105:441): x 1175, 50px circle SVG (`#f5f7fa` disc, `#718ebf` glyph). 30px gap to the search pill.
  - Notification button (105:446): x 1255, 50px circle SVG (`#f5f7fa` disc, `#fe5c73` glyph + dot). 30px gap.
  - Avatar (105:438): x 1340, 60px circle, 40px from the right edge, 35px gap from the notification button. A photo (JPEG, 640 × 426) drawn at 138.46 × 92.31 and offset −58.15px under a 60px circle mask.

## Tokens

- Colours: `ink` (title), `surface` `#f5f7fa` (search pill), `placeholder` `#8ba3cb`, `outline` `#e6eff5`. Also in the file: style "Secondery" `#fe5c73`, used only inside the notification SVG (not tokenised).
- Type: `text-title` 28px Inter 600 (style "Heading one Semibold 28p"); logo 25px in the design, built at 22px (`text-heading`, see tokens.md); placeholder uses the existing `text-body` (15px).
- Size: `h-header` 100px.
- Full table in [tokens.md](tokens.md).

## Components

- **TopBar** (title, search, settings, notifications, avatar). Built in PL-5: `src/components/TopBar.tsx`.
- **Logo**: rendered inside the Sidebar so it stays with the nav when the sidebar collapses.
- Assets downloaded to `src/assets/topbar/` (PL-5): logo.png, avatar.jpg (the file Figma serves is a JPEG, although the URL ends in .png), settings-button.svg, notification-button.svg, search.svg. The circle mask SVG was checked (a 60px circle) and replaced with `rounded-full`, so it isn't saved.

## PL-5 build notes (not from Figma)

- No menu (hamburger) icon exists in the frame. Below 768px the top bar shows a drawn 24px three-line icon in `ink`.
- Below 768px: the title drops to `text-heading` (22px) so it fits next to the menu button and the avatar. Below 640px: the settings and notification buttons are hidden (Settings is still in the sidebar). Below 1024px: the search pill is hidden.
- Search and notifications are visual only (no behaviour yet).
