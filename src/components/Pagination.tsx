import chevron from '../assets/transactions/chevron.svg'
import { focusRing } from './focusRing.ts'
import IconMask from './IconMask.tsx'

type PaginationProps = {
  /** Accessible name of the navigation. */
  label: string
  pageCount: number
  currentPage: number
  onPageChange: (page: number) => void
}

const step = `flex h-10 items-center gap-[7px] rounded-sm aria-disabled:cursor-not-allowed aria-disabled:text-nav-idle forced-colors:aria-disabled:text-system-disabled ${focusRing}`

/** The Figma chevron points down; `turn` rotates it to the left or right. */
function Chevron({ turn }: { turn: string }) {
  return (
    <span className="flex h-3 w-1.5 items-center justify-center">
      <IconMask
        pieces={[{ src: chevron, inset: '-11.79% -5.89% -23.57%' }]}
        size={`h-1.5 w-3 ${turn}`}
      />
    </span>
  )
}

/** At the ends, Previous and Next are `aria-disabled`, not `disabled`, so they keep keyboard focus. */
export default function Pagination({
  label,
  pageCount,
  currentPage,
  onPageChange,
}: PaginationProps) {
  const pages = Array.from({ length: pageCount }, (_, index) => index + 1)
  const isFirst = currentPage === 1
  const isLast = currentPage === pageCount

  return (
    <nav
      aria-label={label}
      className="flex items-center justify-center gap-1.5 font-sans text-body font-medium text-action sm:justify-end sm:gap-3"
    >
      <button
        type="button"
        aria-disabled={isFirst}
        onClick={() => !isFirst && onPageChange(currentPage - 1)}
        className={step}
      >
        <Chevron turn="rotate-90" />
        Previous
      </button>
      <ul className="flex">
        {pages.map((page) => {
          const isCurrent = page === currentPage
          return (
            <li key={page}>
              <button
                type="button"
                aria-label={`Page ${page}`}
                aria-current={isCurrent ? 'page' : undefined}
                onClick={() => onPageChange(page)}
                className={`h-10 rounded-indicator ${focusRing} ${
                  isCurrent
                    ? 'w-10 bg-action text-white forced-colors:bg-system-highlight forced-colors:text-system-highlight-text forced-colors:forced-color-adjust-none'
                    : 'w-[30px] sm:w-[35px]'
                }`}
              >
                {page}
              </button>
            </li>
          )
        })}
      </ul>
      <button
        type="button"
        aria-disabled={isLast}
        onClick={() => !isLast && onPageChange(currentPage + 1)}
        className={`${step} sm:ml-1.5`}
      >
        Next
        <Chevron turn="-rotate-90" />
      </button>
    </nav>
  )
}
