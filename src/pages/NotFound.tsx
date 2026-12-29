import { Link } from 'react-router'

export default function NotFound() {
  return (
    <section aria-label="Page not found">
      <p className="text-body text-muted">
        We couldn't find the page you were looking for.
      </p>
      <Link
        to="/"
        className="mt-2 inline-block text-link font-semibold text-ink underline"
      >
        Go home
      </Link>
    </section>
  )
}
