import { useId } from 'react'
import {
  ChartPlaceholder,
  CreditCard,
  QuickTransfer,
  RecentTransactions,
  SectionHeader,
} from '../components/index.ts'
import { overview } from '../data/overview.ts'

const row = 'grid gap-x-card-gap gap-y-section-gap'

export default function Overview() {
  const cardsHeadingId = useId()
  const { myCards } = overview

  // Column ratios are the design's widths at 1440px; below that the sections stack.
  return (
    <div className="flex flex-col gap-section-gap">
      <div
        className={`${row} wide:grid-cols-[minmax(0,730fr)_minmax(0,350fr)]`}
      >
        <section aria-labelledby={cardsHeadingId}>
          <SectionHeader
            id={cardsHeadingId}
            title={myCards.title}
            link={myCards.link}
          />
          <div className="grid gap-card-gap lg:grid-cols-2">
            {myCards.cards.map(({ id, variant, ...card }) => (
              <CreditCard key={id} card={card} variant={variant} />
            ))}
          </div>
        </section>
        <RecentTransactions {...overview.recentTransactions} />
        <ChartPlaceholder {...overview.weeklyActivity} />
        <ChartPlaceholder {...overview.expenseStatistics} />
      </div>
      <div
        className={`${row} wide:grid-cols-[minmax(0,445fr)_minmax(0,635fr)]`}
      >
        <QuickTransfer {...overview.quickTransfer} />
        <ChartPlaceholder {...overview.balanceHistory} />
      </div>
    </div>
  )
}
