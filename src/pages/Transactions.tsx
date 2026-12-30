import { useId, useState } from 'react'
import {
  Pagination,
  Tabs,
  TransactionList,
  TransactionTable,
} from '../components/index.ts'
import { transactionsPage } from '../data/transactions.ts'
import type {
  TransactionFilter,
  TransactionRecord,
} from '../data/transactions.ts'

const matches: Record<
  TransactionFilter,
  (transaction: TransactionRecord) => boolean
> = {
  all: () => true,
  income: ({ amount }) => amount > 0,
  expense: ({ amount }) => amount < 0,
}

export default function Transactions() {
  const [filter, setFilter] = useState<TransactionFilter>('all')
  const [page, setPage] = useState(1)
  const panelId = useId()
  const { title, filters, labels, pagination } = transactionsPage
  const transactions = transactionsPage.transactions.filter(matches[filter])

  function selectFilter(next: TransactionFilter) {
    setFilter(next)
    setPage(1)
  }

  // The seven columns fit from 1280px. Below that the same rows are shown as a list of cards.
  return (
    <section aria-label={title}>
      <Tabs
        {...filters}
        selected={filter}
        onSelect={selectFilter}
        panelId={panelId}
      />
      <div
        role="tabpanel"
        id={panelId}
        aria-labelledby={`${panelId}-${filter}`}
        className="mt-6 mb-[30px]"
      >
        <div className="hidden xl:block">
          <TransactionTable
            title={title}
            labels={labels}
            transactions={transactions}
          />
        </div>
        <div className="xl:hidden">
          <TransactionList
            title={title}
            labels={labels}
            transactions={transactions}
          />
        </div>
      </div>
      {/* Moves the highlight only: the static data is a single page, so the rows stay the same */}
      <Pagination {...pagination} currentPage={page} onPageChange={setPage} />
    </section>
  )
}
