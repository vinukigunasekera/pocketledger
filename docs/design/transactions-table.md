# Transactions table (Transactions page)

- **Node ID:** `150:516` (file `Fjg7uInsGKsi3HRmLkdAGJ`)
- **Link:** <https://www.figma.com/design/Fjg7uInsGKsi3HRmLkdAGJ/BankDash---Dashboard-UI-Kit---Admin-Template-Dashboard---Admin-Dashboard--Community-?node-id=150-516>
- **Fetched:** 2026-12-30, PL-7, `get_design_context` (with screenshot)
- **Tabs:** not in this node. **Measured by hand in Figma by the user** for PL-7 (0 Figma calls).

## Layout

Page coordinates at 1440px.

- Card: x 290, y 530, 1110 × 397px, white, radius 25px, no border or shadow. 30px side padding.
- Header text at y 552. Line below it at y 582 (1050 × 1px).
- Five rows on a 66px pitch, with lines at y 648, 714, 780 and 846. No line after the last row.
- Body text starts at x 320, 549, 703, 828, 962, 1160 and 1270, so the columns are 229 / 154 / 125 / 134 / 198 / 110 / 100px. Most header texts sit 2px further right.
- Columns: Description, Transaction ID, Type, Card, Date, Amount, Receipt.
- Description cell: 30px round arrow icon, 14px gap, name. Arrow up = money out, down = money in.
- Download button: 100 × 35px, radius 50px, 1px border.

| Description          | Type     | Date             | Amount  |
| -------------------- | -------- | ---------------- | ------- |
| Spotify Subscription | Shopping | 28 Jan, 12.30 AM | -$2,500 |
| Freepik Sales        | Transfer | 25 Jan, 10.40 PM | +$750   |
| Mobile Service       | Service  | 20 Jan, 10.40 PM | -$150   |
| Wilson               | Transfer | 15 Jan, 03.29 PM | -$1050  |
| Emilly               | Transfer | 14 Jan, 10.40 PM | +$840   |

Every row has transaction ID #12548796 and card "1234 \*\*\*\*".

### Tabs (measured by the user, 0 Figma calls)

| Part                      | Style                         | Size      |
| ------------------------- | ----------------------------- | --------- |
| All Transactions (active) | Inter Medium 16px, `#1814f3`  | 123 × 19  |
| Income (inactive)         | Inter Medium 16px, `#718ebf`  | 57 × 19   |
| Expense (inactive)        | same as Income                | 66px wide |
| Underline                 | `#1814f3`                     | 145 × 3   |
| Divider                   | `#ebeef2`                     | 1110 × 1  |

**Inferred, not measured:** 40px between tabs, 8px from label to underline, the underline centred on the label with square ends and 22px wider than it on every tab, 24px from divider to card, and the hover colour (`ink`).

## Tokens

- Colours: `muted` (header, arrow icons, inactive tabs), `strong` (body), `outline` (line under the header), `navy` `#123288` (Download, **new in PL-7**), `action` (active tab).
- **Known differences** (existing tokens reused): amounts are `#16dbaa` / `#fe5c73` in this frame and use `success` / `danger`, so both pages match (the user's choice); row lines are `#f2f4f7` and use `surface`; the tab divider is `#ebeef2` and uses `field`.
- Type: header and amount `text-item` Inter 500; body `text-item` Inter 400; Download `text-body` Inter 400.
- Full table in [tokens.md](tokens.md).

## Components

- **TransactionTable** (from 1280px), **TransactionList** (below), **Tabs**, **Amount**, **DirectionIcon**, **DownloadButton**. Built in PL-7 in `src/components/`.
- Assets in `src/assets/transactions/`: `arrow-up.svg`, `arrow-down.svg`. Rows 3 to 5 use the same drawings, so they were not saved again. They are drawn as masks through `IconMask`, so their colour comes from `text-muted`.

## PL-7 build notes (not from Figma)

- The third Download button is `#1814f3` in the design. This was read as the hover state, and left out while the button is disabled.
- Download is disabled (`aria-disabled`) and says "not available yet" in its tooltip and accessible name.
- Descriptions wrap when they are too long for the column. The other columns stay on one line.
- "-$1050" shows as "-$1,050", like the other amounts. The dates have no year; the data uses 2021, as on Overview.
- The card list is our own design: no mobile frame was read.
- In the design the table sits at y 530, below other sections. Those aren't part of PL-7, so here the tabs start at the top of the page.
