import type {
  TransactionLabels,
  TransactionRecord,
} from '../data/transactions.ts'
import { formatDateTime, formatTransactionId } from '../format.ts'
import Amount from './Amount.tsx'
import DirectionIcon from './DirectionIcon.tsx'
import DownloadButton from './DownloadButton.tsx'

type TransactionTableProps = {
  title: string
  labels: TransactionLabels
  transactions: TransactionRecord[]
}

// The design's column widths. They add up to the 1050px inside the card, and the browser scales
// them when the card is narrower or wider. Only the description wraps.
const columns: { key: keyof TransactionLabels; width: string }[] = [
  { key: 'description', width: 'w-[229px]' },
  { key: 'transactionId', width: 'w-[154px]' },
  { key: 'type', width: 'w-[125px]' },
  { key: 'card', width: 'w-[134px]' },
  { key: 'date', width: 'w-[198px]' },
  { key: 'amount', width: 'w-[110px]' },
  { key: 'receipt', width: 'w-[100px]' },
]

const cell =
  'h-[66px] border-b border-surface pr-2 last:pr-0 group-last:border-transparent'

/** Needs about 890px. On narrower screens the page shows TransactionList instead. */
export default function TransactionTable({
  title,
  labels,
  transactions,
}: TransactionTableProps) {
  return (
    <div className="rounded-card bg-white px-[30px] pb-3.5 font-sans">
      <table
        aria-label={title}
        className="w-full border-separate border-spacing-0 text-left text-item whitespace-nowrap text-strong"
      >
        <thead className="text-muted">
          <tr>
            {columns.map(({ key, width }) => (
              <th
                key={key}
                scope="col"
                className={`border-b border-outline pt-[22px] pr-2 pb-2.5 font-medium last:pr-0 ${width}`}
              >
                {labels[key]}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {transactions.map((transaction) => (
            <tr key={transaction.id} className="group">
              <th scope="row" className={`font-normal ${cell}`}>
                {/* 200px keeps the design's longest name on one line; longer names wrap */}
                <span className="flex min-w-[200px] items-center gap-3.5 py-2 whitespace-normal">
                  <DirectionIcon amount={transaction.amount} />
                  <span className="min-w-0 wrap-anywhere">
                    {transaction.description}
                  </span>
                </span>
              </th>
              <td className={cell}>
                {formatTransactionId(transaction.transactionId)}
              </td>
              <td className={cell}>{transaction.type}</td>
              <td className={cell}>{transaction.card}</td>
              <td className={cell}>
                <time dateTime={transaction.date}>
                  {formatDateTime(transaction.date)}
                </time>
              </td>
              <td className={cell}>
                <Amount value={transaction.amount} />
              </td>
              <td className={cell}>
                <DownloadButton description={transaction.description} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
