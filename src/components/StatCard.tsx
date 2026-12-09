import type { ReactNode } from 'react'

type StatCardProps = {
  label: string
  value: string
  icon?: ReactNode
}

export default function StatCard({ label, value, icon }: StatCardProps) {
  return (
    <article className="flex items-center gap-4 rounded-card border border-divider bg-white px-card-x py-card-y font-card">
      {icon && (
        <span aria-hidden="true" className="shrink-0 text-muted">
          {icon}
        </span>
      )}
      <dl className="flex flex-col gap-1">
        <dt className="text-caption text-muted">{label}</dt>
        <dd className="text-amount font-bold text-ink">{value}</dd>
      </dl>
    </article>
  )
}
