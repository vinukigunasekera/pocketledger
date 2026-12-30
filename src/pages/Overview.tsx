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

// Below 1024px the cards are one swipeable row that runs to the screen edges, so the next card
// peeks in (the negative margins cancel <main>'s padding). The scrollbar is hidden, as in the
// design. From 1024px they are a two-column grid, capped at the design's 350px per card until the
// page itself gets columns at 1280px.
const cardRow =
  '-mx-4 flex snap-x snap-mandatory scroll-px-4 gap-5 overflow-x-auto px-4 max-lg:[scrollbar-width:none] max-lg:[&::-webkit-scrollbar]:hidden focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary sm:gap-card-gap md:-mx-10 md:scroll-px-10 md:px-10 lg:mx-0 lg:grid lg:snap-none lg:grid-cols-[repeat(2,minmax(0,350px))] lg:overflow-visible lg:px-0 xl:grid-cols-2'

export default function Overview() {
  const cardsHeadingId = useId()
  const { myCards } = overview

  // From 1440px the column ratios are the design's widths. From 1280px one column is fixed so its
  // content fits (345px = the longest transaction row) and the other flexes. Below that, they stack.
  return (
    <div className="flex flex-col gap-section-gap">
      <div
        className={`${row} xl:grid-cols-[minmax(0,1fr)_345px] wide:grid-cols-[minmax(0,730fr)_minmax(0,350fr)]`}
      >
        <section aria-labelledby={cardsHeadingId} className="min-w-0">
          <SectionHeader
            id={cardsHeadingId}
            title={myCards.title}
            link={myCards.link}
          />
          <div role="group" aria-label={myCards.rowLabel} className={cardRow}>
            {myCards.cards.map(({ id, variant, ...card }) => (
              <div
                key={id}
                className="w-[265px] shrink-0 snap-start sm:w-[350px] lg:w-auto"
              >
                <CreditCard card={card} variant={variant} />
              </div>
            ))}
          </div>
        </section>
        <RecentTransactions {...overview.recentTransactions} />
        <ChartPlaceholder {...overview.weeklyActivity} />
        <ChartPlaceholder {...overview.expenseStatistics} />
      </div>
      <div
        className={`${row} xl:grid-cols-[445px_minmax(0,1fr)] wide:grid-cols-[minmax(0,445fr)_minmax(0,635fr)]`}
      >
        <QuickTransfer {...overview.quickTransfer} />
        <ChartPlaceholder {...overview.balanceHistory} />
      </div>
    </div>
  )
}
