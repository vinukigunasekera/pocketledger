# Quick Transfer (Overview page section)

- **Node ID:** `105:386` (file `Fjg7uInsGKsi3HRmLkdAGJ`)
- **Link:** <https://www.figma.com/design/Fjg7uInsGKsi3HRmLkdAGJ/BankDash---Dashboard-UI-Kit---Admin-Template-Dashboard---Admin-Dashboard--Community-?node-id=105-386>
- **Fetched:** 2026-12-30, PL-6, `get_design_context` (with screenshot)

## Layout

- Title at x 290, y 822. Card 445 × 276px at x 290, y 869 (47px below the title's top edge). White, radius 25px, **no border or shadow**.
- Recipients: 70px round avatars at x 320 / 440 / 556, y 904 (35px from the card top). Name at y 989 and role at y 1013, centred under the avatar.
- Livia Bator, CEO (selected: name and role are bold in the screenshot) · Randy Press, Director · Workman, Designer.
- Next button: 50px circle at x 659, y 945.
- Amount row at y 1060, 50px high, ending 35px from the card bottom: "Write Amount" at x 315; pill 265 × 50 at x 445 with "525.50" inset 30px; Send button 125 × 50 covering the pill's right end (x 585 → 710, 25px from the card edge).

## Tokens

- Colours: `strong` `#232323` (name), `muted` (role, label, amount), `field` `#edf1f7` (pill), `action` `#1814f3` (Send), `white`.
- Type: `text-item` 16px (style "Body one Regular 16p"; Send is Inter 500), `text-body` 15px (style "Body two regular 15p").
- Shadow: `shadow-button` (style "Shadow 1": 4px 4px 18px -2px, `#e7e4e8` at 80%).
- Full table in [tokens.md](tokens.md).

## Components

- **QuickTransfer**. Built in PL-6: `src/components/QuickTransfer.tsx`.
- Assets downloaded to `src/assets/overview/` (PL-6): `next-button.svg` (extends past the 50px circle to hold its shadow: inset `-24% -40% -40% -24%`) and `send.svg`.

## PL-6 build notes (not from Figma)

- Avatars are initials, not the design's masked photos (asked for in the ticket). The photos were not downloaded.
- Send and the next button are visual only. Choosing a recipient and typing an amount work.
