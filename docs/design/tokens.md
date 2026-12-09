# Design tokens (PL-3)

**Source:** Figma frame "My Cards" on the Overview page, node `126:99`
<https://www.figma.com/design/Fjg7uInsGKsi3HRmLkdAGJ/BankDash---Dashboard-UI-Kit---Admin-Template-Dashboard---Admin-Dashboard--Community-?node-id=126-99>
Read on 2026-12-07 with `get_design_context` (see [figma-usage.md](figma-usage.md)).

**Code:** `src/theme.css` (Tailwind v4 `@theme` block). This is the only file allowed to contain hex values.

> Scope note: node 126:99 is a single section (two credit cards), not the whole Overview page.
> Only `get_design_context` was called; `get_variable_defs` was **not**. So the Figma
> variables and styles were never read directly. The response reported one named style on
> this node ("Heading two Semibold 22p"). Whether the file has other styles, or any variables,
> is **unknown**. Every other value below was read from raw fills, font settings and layer
> positions in the generated code, so the Figma style/variable names for those values are unknown.
> Things the frame doesn't show (page background, primary/button blue, shadows, sidebar) are
> listed under "Not in this frame" and are deliberately **not** tokenised yet.

## Colours

Tailwind's default palette is removed (`--color-*: initial`), so only these colours exist.

| Role (Figma usage)                              | CSS variable        | Utility examples                  | Value     |
| ----------------------------------------------- | ------------------- | --------------------------------- | --------- |
| White: card bg, text on the blue card            | `--color-white`     | `bg-white`, `text-white/70`       | `#ffffff` |
| Primary text: headings, amounts, card number     | `--color-ink`       | `text-ink`                        | `#343c6a` |
| Secondary text: labels (Balance, CARD HOLDER)    | `--color-muted`     | `text-muted`                      | `#718ebf` |
| Border/divider: white card border and footer     | `--color-divider`   | `border-divider`                  | `#dfeaf2` |
| Blue card gradient start (2.6%)                  | `--color-card-from` | `from-card-from`                  | `#4c49ed` |
| Blue card gradient end (101.2%)                  | `--color-card-to`   | `to-card-to`                      | `#0a06f4` |

Opacity variants, so no extra hex values are needed:

- Labels on the blue card: `rgba(255,255,255,0.7)` → `text-white/70`
- Blue card footer overlay: vertical gradient `rgba(255,255,255,0.15)` → `rgba(255,255,255,0)` → `bg-linear-to-b from-white/15 to-white/0`
- Blue card gradient angle: ≈115° → `bg-linear-[115deg] from-card-from to-card-to`

## Fonts

| Family | Used for                                      | Weights in design      | CSS variable  | Utility     | Package                     |
| ------ | --------------------------------------------- | ---------------------- | ------------- | ----------- | --------------------------- |
| Inter  | Section titles ("My Cards"), "See All" link   | Semi Bold 600          | `--font-sans` | `font-sans` | `@fontsource-variable/inter` |
| Lato   | Everything inside the cards                   | Regular 400, Semibold 600 | `--font-card` | `font-card` | `@fontsource/lato` (400, 700) |

**⚠ Lato Semibold (600) is not available.** Lato on Google Fonts and Fontsource only ships 100/300/400/700/900.
**Decision (confirmed by the user, 2026-12-07):** inside the cards, use `font-bold` (700) for the design's "Semibold". This is a **known difference** from the design: 700 is slightly heavier than 600.
Both fonts are self-hosted: they're bundled from `node_modules` and there's no request to Google Fonts. They're imported in `src/index.css`.

## Type scale

Line height for every style is Figma "auto" (`leading-[normal]`), stored as `normal`. Figma reported `lineHeight: 100` with no unit; the user confirmed on 2026-12-07 that it means auto/`normal`.

| Token             | Utility        | Size | Seen on (family / weight)                                      |
| ----------------- | -------------- | ---- | -------------------------------------------------------------- |
| `--text-caption`  | `text-caption` | 12px | Labels: Balance, CARD HOLDER, VALID THRU (Lato 400)            |
| `--text-body`     | `text-body`    | 15px | Card holder name, expiry date (Lato 600→700)                    |
| `--text-link`     | `text-link`    | 17px | "See All" (Inter 600, right-aligned)                           |
| `--text-amount`   | `text-amount`  | 20px | Balance amount "$5,756" (Lato 600→700)                          |
| `--text-heading`  | `text-heading` | 22px | Section title "My Cards" (Inter 600, named style "Heading two Semibold 22p"); card number (Lato 600→700) |

Tailwind's default text sizes (`text-xs` … `text-9xl`) are still available, but use the tokens above for BankDash UI.

## Spacing

The default 4px base unit (`--spacing: 0.25rem`) is kept, so `p-4` = 16px etc. Named values were measured from layer positions:

| Token                | Utility examples        | Value | Measured from                                       |
| -------------------- | ----------------------- | ----- | --------------------------------------------------- |
| `--spacing-card-x`   | `px-card-x`             | 26px  | Card left edge → text left edge (290 → 316)          |
| `--spacing-card-y`   | `pt-card-y`             | 24px  | Card top → "Balance" label top (172 → 196)           |
| `--spacing-card-gap` | `gap-card-gap`          | 30px  | Gap between the two cards (640 → 670)                |

Other measurements (inferred, not tokenised): section title top → cards top 47px (≈20px gap below the title text); card footer strip 70px tall with text ≈20px from its top.

## Radii

| Token           | Utility        | Value | Seen on                                     |
| --------------- | -------------- | ----- | ------------------------------------------- |
| `--radius-card` | `rounded-card` | 25px  | Both cards; footer strip uses bottom corners only (`rounded-b-card`) |

## Shadows

None in this frame. The white card is separated only by a 1px `#dfeaf2` border.

## Components seen (notes for later tickets)

- **Credit card**: 350 × 235px, `rounded-card`. Two variants:
  - *Blue*: 115° gradient `card-from → card-to`, white text, labels `white/70`, footer strip with the white 15% → 0% overlay.
  - *White*: `bg-white`, 1px `border-divider`, `ink` text, `muted` labels, footer strip separated by a `divider` border.
  - Layout: Balance (caption) + amount (amount) top-left; chip icon top-right (≈35px); CARD HOLDER / VALID THRU label-value pairs in two columns (second column at +157px); footer 70px tall with masked card number (heading size) + card-network logo (44 × 30px) on the right.
- **Section header**: title `text-heading font-semibold text-ink` (Inter) on the left; "See All" link `text-link font-semibold text-ink` right-aligned on the same line.
- **Buttons**: none visible in this frame.
- **StatCard** (PL-4, built from this cache only, **no Figma frame**): `src/components/StatCard.tsx`. Reuses the white credit card's look: `bg-white`, `border-divider`, `rounded-card`, `px-card-x py-card-y`, `font-card`, label `text-caption text-muted`, value `text-amount font-bold text-ink`. **Inferred, not measured:** the card's size, the 4px label→value gap, the 16px icon gap and the icon slot. Check against a real stat-card frame before relying on it.
- **Assets** (chip PNGs, card-network SVGs) were **not** downloaded. They belong to a later card-component ticket.

## Not in this frame (to fetch later if needed)

Page background colour, the primary "brand" blue used for buttons and active nav, sidebar and top-bar styles, shadows, chart colours, and success/danger colours. ### App-shell placeholders (not from Figma)

The app shell had to change once the default palette was removed. These choices are **placeholders**, not design values. The user confirmed on 2026-12-07 to keep them until a frame with the page shell is read:

| Where                                    | Placeholder                         | Was                     |
| ---------------------------------------- | ----------------------------------- | ----------------------- |
| Page background (`src/App.tsx`)          | `bg-white`                          | `bg-slate-50`           |
| Body text colour (`src/App.tsx`)         | `text-ink`                          | `text-slate-900`        |
| Header border (`src/App.tsx`)            | `border-divider`                    | `border-slate-200`      |
| Logo text (`src/App.tsx`)                | `text-heading font-semibold` (22px) | `text-lg font-semibold` |
| Page titles (`Home.tsx`, `NotFound.tsx`) | `text-heading font-semibold` (22px) | `text-2xl font-bold`    |
| Home subtitle (`Home.tsx`)               | `text-body text-muted`              | `text-slate-600`        |
| NotFound link (`NotFound.tsx`)           | `text-link font-semibold text-ink`  | `text-blue-600`         |
