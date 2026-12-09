import { StatCard } from '../components/index.ts'

export default function Home() {
  return (
    <section>
      <h1 className="text-heading font-semibold">Welcome to PocketLedger</h1>
      <p className="mt-2 text-body text-muted">Your project is set up.</p>
      {/* Placeholder data to preview StatCard (PL-4) */}
      <div className="mt-8 flex flex-wrap gap-card-gap">
        <StatCard label="Balance" value="$5,756" />
        <StatCard label="Expenses" value="$1,240" />
      </div>
    </section>
  )
}
