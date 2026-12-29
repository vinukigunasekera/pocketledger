import { StatCard } from '../components/index.ts'

export default function Overview() {
  return (
    <section aria-label="Overview">
      <p className="text-body text-muted">Your project is set up.</p>
      {/* Placeholder data to preview StatCard (PL-4) */}
      <div className="mt-8 flex flex-wrap gap-card-gap">
        <StatCard label="Balance" value="$5,756" />
        <StatCard label="Expenses" value="$1,240" />
      </div>
    </section>
  )
}
