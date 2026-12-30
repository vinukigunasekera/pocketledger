import discCard from '../assets/overview/disc-card.svg'
import discPaypal from '../assets/overview/disc-paypal.svg'
import discTransfer from '../assets/overview/disc-transfer.svg'
import iconCard from '../assets/overview/icon-card.svg'
import iconPaypal from '../assets/overview/icon-paypal.svg'
import iconTransfer from '../assets/overview/icon-transfer.svg'

export type SectionLink = {
  label: string
  path: string
}

export type CreditCardVariant = 'dark' | 'light'

export type CreditCardData = {
  id: string
  variant: CreditCardVariant
  balance: number
  holder: string
  /** MM/YY */
  validThru: string
  maskedNumber: string
}

export type TransactionIcon = {
  disc: string
  glyph: string
  /** Position of the glyph inside its 28px box, from Figma. */
  inset: string
}

export type Transaction = {
  id: string
  name: string
  /** ISO date, YYYY-MM-DD */
  date: string
  /** Positive = money in, negative = money out */
  amount: number
  icon: TransactionIcon
}

export type Recipient = {
  id: string
  name: string
  role: string
  initials: string
}

/** Card height: tall = 322px, short = 276px (docs/design/overview-charts.md). */
export type ChartSize = 'tall' | 'short'

export type ChartPlaceholderData = {
  title: string
  label: string
  size: ChartSize
}

export type OverviewData = {
  myCards: {
    title: string
    link: SectionLink
    /** Accessible name of the row of cards, which takes keyboard focus when it scrolls. */
    rowLabel: string
    cards: CreditCardData[]
  }
  recentTransactions: { title: string; transactions: Transaction[] }
  quickTransfer: {
    title: string
    recipients: Recipient[]
    defaultAmount: number
  }
  weeklyActivity: ChartPlaceholderData
  expenseStatistics: ChartPlaceholderData
  balanceHistory: ChartPlaceholderData
}

/**
 * Static data for the Overview page (PL-6). Transactions, recipients and the $5,756 balance come
 * from the Figma frames. Card holders, expiry dates and card numbers are made-up sample values.
 */
export const overview: OverviewData = {
  myCards: {
    title: 'My Cards',
    link: { label: 'See All', path: '/credit-cards' },
    rowLabel: 'Credit cards',
    cards: [
      {
        id: 'card-1',
        variant: 'dark',
        balance: 5756,
        holder: 'Sample Holder',
        validThru: '12/29',
        maskedNumber: '0000 **** **** 1234',
      },
      {
        id: 'card-2',
        variant: 'light',
        balance: 5756,
        holder: 'Sample Holder',
        validThru: '08/30',
        maskedNumber: '0000 **** **** 5678',
      },
    ],
  },
  recentTransactions: {
    title: 'Recent Transactions',
    transactions: [
      {
        id: 'transaction-1',
        name: 'Deposit from my Card',
        date: '2021-01-28',
        amount: -850,
        icon: {
          disc: discCard,
          glyph: iconCard,
          inset: '25.78% 10.94% 12.11% 10.94%',
        },
      },
      {
        id: 'transaction-2',
        name: 'Deposit Paypal',
        date: '2021-01-25',
        amount: 2500,
        icon: {
          disc: discPaypal,
          glyph: iconPaypal,
          inset: '9.37% 10.28% 9.37% 17.4%',
        },
      },
      {
        id: 'transaction-3',
        name: 'Jemi Wilson',
        date: '2021-01-21',
        amount: 5400,
        icon: { disc: discTransfer, glyph: iconTransfer, inset: '6.06%' },
      },
    ],
  },
  quickTransfer: {
    title: 'Quick Transfer',
    recipients: [
      {
        id: 'recipient-1',
        name: 'Livia Bator',
        role: 'CEO',
        initials: 'LB',
      },
      {
        id: 'recipient-2',
        name: 'Randy Press',
        role: 'Director',
        initials: 'RP',
      },
      {
        id: 'recipient-3',
        name: 'Workman',
        role: 'Designer',
        initials: 'W',
      },
    ],
    defaultAmount: 525.5,
  },
  weeklyActivity: {
    title: 'Weekly Activity',
    label: 'Weekly activity chart: coming in Part 2',
    size: 'tall',
  },
  expenseStatistics: {
    title: 'Expense Statistics',
    label: 'Expense statistics chart: coming in Part 2',
    size: 'tall',
  },
  balanceHistory: {
    title: 'Balance History',
    label: 'Balance history chart: coming in Part 2',
    size: 'short',
  },
}
