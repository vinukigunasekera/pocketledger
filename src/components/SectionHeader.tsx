import { Link } from 'react-router'
import type { SectionLink } from '../data/overview.ts'

type SectionHeaderProps = {
  /** Heading id, so the section can point to it with `aria-labelledby`. */
  id: string
  title: string
  link?: SectionLink
}

export default function SectionHeader({ id, title, link }: SectionHeaderProps) {
  return (
    <div className="flex min-h-[47px] items-baseline justify-between gap-4 pb-5 font-sans font-semibold text-ink">
      <h2 id={id} className="text-heading">
        {title}
      </h2>
      {link && (
        <Link
          to={link.path}
          className="shrink-0 rounded-sm text-link hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          {link.label}
        </Link>
      )}
    </div>
  )
}
