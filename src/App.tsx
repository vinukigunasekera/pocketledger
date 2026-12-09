import { Link, Outlet } from 'react-router'

export default function App() {
  return (
    <div className="min-h-screen bg-white font-sans text-ink">
      <header className="border-b border-divider bg-white">
        <nav className="mx-auto flex max-w-3xl items-center px-4 py-3">
          <Link to="/" className="text-heading font-semibold">
            PocketLedger
          </Link>
        </nav>
      </header>
      <main className="mx-auto max-w-3xl px-4 py-8">
        <Outlet />
      </main>
    </div>
  )
}
