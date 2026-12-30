import type {
  TransactionLabels,
  TransactionRecord,
} from '../data/transactions.ts'
import { formatDateTime, formatTransactionId } from '../format.ts'
import Amount from './Amount.tsx'
import DirectionIcon from './DirectionIcon.tsx'
import DownloadButton from './DownloadButton.tsx'

type TransactionListProps = {
  title: string
  labels: TransactionLabels
  transactions: TransactionRecord[]
}

/** The transactions as cards, for screens too narrow for TransactionTable. */
export default function TransactionList({
  title,
  labels,
  transactions,
}: TransactionListProps) {
  return (
    <ul
      aria-label={title}
      className="rounded-card bg-white px-5 font-sans sm:px-[30px]"
    >
      {transactions.map((transaction) => {
        const details = [
          [
            labels.transactionId,
            formatTransactionId(transaction.transactionId),
          ],
          [labels.type, transaction.type],
          [labels.card, transaction.card],
        ]
        return (
          <li
            key={transaction.id}
            className="flex flex-col gap-4 border-b border-surface py-5 last:border-b-0"
          >
            <div className="flex items-center gap-3.5">
              <DirectionIcon amount={transaction.amount} />
              <div className="flex min-w-0 flex-col gap-1">
                <p className="text-item font-medium wrap-anywhere text-strong">
                  {transaction.description}
                </p>
                <time
                  dateTime={transaction.date}
                  className="text-body text-muted"
                >
                  {formatDateTime(transaction.date)}
                </time>
              </div>
              <p className="ml-auto">
                <Amount value={transaction.amount} />
              </p>
            </div>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <dl className="grid w-full grid-cols-[82fr_70fr_70fr] gap-x-2 whitespace-nowrap sm:w-auto sm:grid-cols-[82px_70px_70px] sm:gap-x-10">
                {details.map(([label, value]) => (
                  <div key={label} className="flex flex-col gap-1">
                    <dt className="text-caption text-muted">{label}</dt>
                    <dd className="text-body text-strong">{value}</dd>
                  </div>
                ))}
              </dl>
              <DownloadButton description={transaction.description} />
            </div>
          </li>
        )
      })}
    </ul>
  )
}
