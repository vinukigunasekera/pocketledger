import { useId } from 'react'
import type { Transaction } from '../data/overview.ts'
import { formatCurrency, formatDate } from '../format.ts'
import SectionHeader from './SectionHeader.tsx'

type RecentTransactionsProps = {
  title: string
  transactions: Transaction[]
}

export default function RecentTransactions({
  title,
  transactions,
}: RecentTransactionsProps) {
  const headingId = useId()

  return (
    <section aria-labelledby={headingId}>
      <SectionHeader id={headingId} title={title} />
      <ul className="flex min-h-[235px] flex-col gap-2.5 rounded-card bg-white py-[25px] pr-6 pl-[25px] font-sans">
        {transactions.map(({ id, name, date, amount, icon }) => (
          <li key={id} className="flex min-h-[55px] items-center">
            <span
              aria-hidden="true"
              className="relative flex size-[55px] shrink-0 items-center justify-center"
            >
              <img src={icon.disc} alt="" className="absolute inset-0" />
              <span className="relative size-7">
                <span className="absolute" style={{ inset: icon.inset }}>
                  <img src={icon.glyph} alt="" className="size-full" />
                </span>
              </span>
            </span>
            <div className="ml-[17px] flex min-w-0 flex-col gap-[7px]">
              <p className="text-item font-medium text-strong">{name}</p>
              <time dateTime={date} className="text-body text-muted">
                {formatDate(date)}
              </time>
            </div>
            <p
              className={`ml-auto shrink-0 pl-2 text-item font-medium ${
                amount < 0 ? 'text-danger' : 'text-success'
              }`}
            >
              {formatCurrency(amount, { signed: true })}
            </p>
          </li>
        ))}
      </ul>
    </section>
  )
}
