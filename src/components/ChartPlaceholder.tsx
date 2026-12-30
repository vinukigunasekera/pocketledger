import { useId } from 'react'
import type { ChartPlaceholderData, ChartSize } from '../data/overview.ts'
import SectionHeader from './SectionHeader.tsx'

type ChartPlaceholderProps = ChartPlaceholderData

const heights: Record<ChartSize, string> = {
  tall: 'h-chart-tall',
  short: 'h-chart-short',
}

/** Holds a chart's place at the design's size until the real charts arrive in Part 2. */
export default function ChartPlaceholder({
  title,
  label,
  size,
}: ChartPlaceholderProps) {
  const headingId = useId()

  return (
    <section aria-labelledby={headingId}>
      <SectionHeader id={headingId} title={title} />
      <div className={`rounded-card bg-white p-[25px] ${heights[size]}`}>
        <p className="flex h-full items-center justify-center rounded-card border border-dashed border-divider p-4 text-center font-sans text-balance text-body text-muted">
          {label}
        </p>
      </div>
    </section>
  )
}
