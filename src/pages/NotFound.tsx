import { Link } from 'react-router'

export default function NotFound() {
  return (
    <section>
      <h1 className="text-heading font-semibold">Page not found</h1>
      <Link
        to="/"
        className="mt-2 inline-block text-link font-semibold text-ink underline"
      >
        Go home
      </Link>
    </section>
  )
}
