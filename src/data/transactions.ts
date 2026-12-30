export type TransactionType = 'Shopping' | 'Transfer' | 'Service'

export type TransactionRecord = {
  /** Unique key. The design shows the same `transactionId` on every row. */
  id: string
  description: string
  /** Digits only; `formatTransactionId` adds the # (with it, `check:hex` sees a colour). */
  transactionId: string
  type: TransactionType
  card: string
  /** ISO date and time, shown as written (UTC) */
  date: string
  /** Positive = money in, negative = money out */
  amount: number
}

/** Column headings; the card list uses them as labels too. */
export type TransactionLabels = {
  description: string
  transactionId: string
  type: string
  card: string
  date: string
  amount: string
  receipt: string
}

export type TransactionFilter = 'all' | 'income' | 'expense'

export type TransactionsData = {
  title: string
  filters: {
    label: string
    tabs: { id: TransactionFilter; label: string }[]
  }
  labels: TransactionLabels
  transactions: TransactionRecord[]
  /** `pageCount` is the design's number; there is only one page of data. */
  pagination: { label: string; pageCount: number }
}

/**
 * Static data for the Transactions page (PL-7), from the Figma frames (nodes 150:516 and 105:426).
 * The design's dates have no year; 2021 matches the Overview data.
 */
export const transactionsPage: TransactionsData = {
  title: 'Transactions',
  filters: {
    label: 'Filter transactions',
    tabs: [
      { id: 'all', label: 'All Transactions' },
      { id: 'income', label: 'Income' },
      { id: 'expense', label: 'Expense' },
    ],
  },
  labels: {
    description: 'Description',
    transactionId: 'Transaction ID',
    type: 'Type',
    card: 'Card',
    date: 'Date',
    amount: 'Amount',
    receipt: 'Receipt',
  },
  transactions: [
    {
      id: 'transaction-1',
      description: 'Spotify Subscription',
      transactionId: '12548796',
      type: 'Shopping',
      card: '1234 ****',
      date: '2021-01-28T00:30Z',
      amount: -2500,
    },
    {
      id: 'transaction-2',
      description: 'Freepik Sales',
      transactionId: '12548796',
      type: 'Transfer',
      card: '1234 ****',
      date: '2021-01-25T22:40Z',
      amount: 750,
    },
    {
      id: 'transaction-3',
      description: 'Mobile Service',
      transactionId: '12548796',
      type: 'Service',
      card: '1234 ****',
      date: '2021-01-20T22:40Z',
      amount: -150,
    },
    {
      id: 'transaction-4',
      description: 'Wilson',
      transactionId: '12548796',
      type: 'Transfer',
      card: '1234 ****',
      date: '2021-01-15T15:29Z',
      amount: -1050,
    },
    {
      id: 'transaction-5',
      description: 'Emilly',
      transactionId: '12548796',
      type: 'Transfer',
      card: '1234 ****',
      date: '2021-01-14T22:40Z',
      amount: 840,
    },
  ],
  pagination: { label: 'Transaction pages', pageCount: 4 },
}
